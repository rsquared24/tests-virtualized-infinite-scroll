# Virtualized Infinite Scroll List

A high-performance, virtualized infinite scrolling list component built with React and TypeScript, designed to handle tens of thousands of items with smooth performance and memory efficiency.

## 🚀 Features

- **Virtualized Rendering**: Only visible items are rendered in the DOM
- **Infinite Scrolling**: Automatic data fetching as user approaches end
- **Memory Efficient**: Items outside viewport are unmounted
- **Smooth Performance**: No scroll jank even with large datasets
- **Type Safety**: Full TypeScript generics for any item type
- **Loading States**: Built-in loading indicators during data fetch
- **Duplicate Prevention**: Ensures data integrity across multiple fetches

## 📋 Requirements

### Performance & Rendering

1. **Windowed Rendering**
   - Only visible items rendered in DOM at any time
   - Dynamic item rendering based on scroll position
   - Automatic unmounting of off-screen items
   - Memory optimization for large datasets

2. **Smooth User Experience**
   - No scroll jank or performance degradation
   - Responsive scrolling with large item counts
   - Efficient re-rendering strategies
   - Optimized viewport calculations

### Data Management

3. **Infinite Scroll Loading**
   - Automatic detection when approaching list end
   - Trigger data fetching before user reaches bottom
   - Configurable fetch threshold distance
   - Seamless data appending

4. **Data Integrity**
   - Prevention of duplicate items during fetches
   - Consistent item ordering
   - Error handling for failed requests
   - Loading state management

### Technical Requirements

5. **Type Safety & Generics**
   - Generic component accepting any item type
   - Type-safe props and callbacks
   - IntelliSense support for item properties

6. **Accessibility & UX**
   - Loading indicators during data fetch
   - Keyboard navigation support
   - Screen reader compatibility
   - Error state handling

## 🎯 Expected Behavior

### Virtualization Flow
```
Initial Load: [Items 1-10 visible] (Items 11-1000+ not rendered)
       ↓ (User scrolls down)
Mid-scroll: [Items 15-25 visible] (Items 1-14 & 26+ not rendered)
       ↓ (Approaching end)
Near End: [Items 90-100 visible] + Loading indicator
       ↓ (Fetch completes)
Extended: [Items 90-110 visible] (New items 101-110 added)
```

### Performance Characteristics
- **DOM Nodes**: ~10-20 items rendered regardless of total count
- **Memory Usage**: Stable even with 100,000+ items
- **Scroll Performance**: 60fps maintained during scrolling
- **Load Time**: <100ms for initial render

## 🛠️ API Design

### Component Interface
```typescript
interface VirtualListProps<T> {
  // Rendering configuration
  itemHeight: number;
  height: number;
  
  // Data management
  items?: T[];
  fetchMore: (offset: number) => Promise<T[]>;
  
  // Rendering
  renderItem: (item: T, index: number) => React.ReactNode;
  
  // Optional configuration
  threshold?: number; // Distance from end to trigger fetch
  loadingComponent?: React.ReactNode;
  errorComponent?: React.ReactNode;
  overscan?: number; // Extra items to render outside viewport
}
```

### Usage Example
```typescript
interface UserItem {
  id: string;
  name: string;
  email: string;
}

<VirtualList<UserItem>
  itemHeight={40}
  height={400}
  fetchMore={async (offset: number) => {
    const response = await api.getUsers({ offset, limit: 50 });
    return response.users;
  }}
  renderItem={(user, index) => (
    <div key={user.id}>
      <strong>{user.name}</strong>
      <span>{user.email}</span>
    </div>
  )}
  threshold={200} // Fetch when 200px from bottom
  overscan={5} // Render 5 extra items for smoother scrolling
/>
```

## 🧪 Testing Requirements

### Core Functionality Tests

1. **Virtualization Behavior**
   ```javascript
   // Test: Only visible items rendered
   - Render 1000 items with 400px height, 40px item height
   - Verify only ~10 DOM nodes exist
   - Scroll to middle → verify different items rendered
   ```

2. **Infinite Scroll Trigger**
   ```javascript
   // Test: Fetches more data near bottom
   - Mock fetchMore function
   - Scroll to within threshold distance
   - Verify fetchMore called with correct offset
   ```

3. **Loading States**
   ```javascript
   // Test: Loading indicator during fetch
   - Trigger infinite scroll
   - Verify loading indicator appears
   - Wait for fetch completion → loading disappears
   ```

4. **Data Integrity**
   ```javascript
   // Test: No duplicate items
   - Load initial data
   - Trigger multiple fetches
   - Verify each item appears exactly once
   ```

### Performance Tests

5. **Memory Management**
   ```javascript
   // Test: DOM node count remains constant
   - Load large dataset (10,000+ items)
   - Scroll through entire list
   - Verify DOM node count stays ~10-20
   ```

6. **Scroll Performance**
   ```javascript
   // Test: Smooth scrolling maintained
   - Monitor frame rate during scroll
   - Verify no dropped frames or jank
   - Test with various item heights
   ```

## 📊 Implementation Architecture

### Core Components

| Component | Responsibility |
|-----------|---------------|
| **VirtualList** | Main container, scroll handling, data management |
| **VirtualItem** | Individual item wrapper with positioning |
| **ScrollManager** | Viewport calculations and scroll optimization |
| **DataManager** | Infinite scroll logic and data fetching |
| **LoadingIndicator** | Visual feedback during data fetch |

### Key Algorithms

#### Viewport Calculation
```typescript
interface ViewportInfo {
  startIndex: number;
  endIndex: number;
  offsetY: number;
}

const calculateViewport = (
  scrollTop: number,
  containerHeight: number,
  itemHeight: number,
  totalItems: number,
  overscan: number = 0
): ViewportInfo => {
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    totalItems - 1,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );
  const offsetY = startIndex * itemHeight;
  
  return { startIndex, endIndex, offsetY };
};