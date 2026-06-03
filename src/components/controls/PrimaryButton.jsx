import { Loader2 } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function PrimaryButton({
  children,
  loading = false,
  disabled,
  ...props
}) {
  return (
    <Button
      variant="primary"
      size="lg"
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
}
