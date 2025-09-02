import { Box } from '@mui/material';
import { grey } from '@mui/material/colors';
import { useCallback, useEffect, useRef, useState } from 'react';

const getData = (start: number, end: number) => {
  let idx = start;
  const len = (end - start) + 1;
  const items = Array.from({ length: len }).map((_) => idx++);
  return items;
}

export const App = () => {
  const ITEMS_PER_BATCH = 20;
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(20);
  const [items, setItems] = useState(getData(start, end));

  const containerRef = useRef<any>(null)
  const arrRefs = useRef<any>([])

  const loadMore = useCallback(() => {
    const newStart = start + ITEMS_PER_BATCH;
    const newEnd = end + ITEMS_PER_BATCH;
    const newItems = [...items, ...getData(newStart, newEnd)];
    setStart(newStart);
    setEnd(newEnd);
    setItems(newItems);
  }, [start, end, items]);

  const handleScroll = (e: Event) => {
    const target = e.target as HTMLElement;
    const scrollTop = target.scrollTop;
    const scrollHeight = target.scrollHeight;
    const clientHeight = target.clientHeight;
    const threshold = 100;
    if ((scrollTop + clientHeight) >= (scrollHeight - threshold)) {
      loadMore();
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [loadMore]);

  return (
    <>
      <Box
        ref={containerRef}
        sx={{ maxHeight: 400, overflowY: "scroll" }}
      >
        {items.map((item, idx) => (
          <Box
            ref={(e: any) => arrRefs.current[idx] = e}
            key={idx}
            sx={{ width: 400, height: 40, background: grey[300], mb: "10px" }}
          >
            {item}
          </Box>
        ))}
      </Box>
    </>
  )
}
