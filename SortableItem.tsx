import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

type SortableItemProps = {
  item: string;
};

function SortableItem({ item }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <ListItem
      ref={setNodeRef}
      style={style}
      disablePadding
      sx={{ mb: 1.25, opacity: isDragging ? 0.85 : 1 }}
      {...attributes}
      {...listeners}
    >
      <ListItemButton
        sx={{
          border: '1px solid #d6dde8',
          borderRadius: 2,
          backgroundColor: '#fff',
          boxShadow: isDragging ? '0 10px 24px rgba(12, 59, 112, 0.16)' : 'none',
        }}
      >
        <ListItemIcon sx={{ minWidth: 36, color: '#1d4f91' }}>
          <DragIndicatorRoundedIcon />
        </ListItemIcon>
        <ListItemText primary={item} />
      </ListItemButton>
    </ListItem>
  );
}

export default SortableItem;
