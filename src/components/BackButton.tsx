import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function BackButton() {
  const navigate = useNavigate();

  function handleBack() {
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx;
    if (typeof historyIndex === 'number' && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      title="Back"
      className="inline-flex items-center justify-center w-[44px] h-[44px] min-w-[44px] min-h-[44px] rounded-lg text-[#111827] hover:bg-[#F7F8FA] transition-colors shrink-0 cursor-pointer"
    >
      <ArrowLeft size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
