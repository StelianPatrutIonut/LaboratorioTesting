import { renderHook, act } from '@testing-library/react';
import { useConfirmationDialog } from './confirmation-dialog.hook';

describe('useConfirmationDialog hook specs', () => {
  it('should return initial state with isOpen equals false', () => {
    const { result } = renderHook(() => useConfirmationDialog());
    expect(result.current.isOpen).toBe(false);
  });

  it('should set isOpen to true when calling onOpenDialog', () => {
    const { result } = renderHook(() => useConfirmationDialog());

 act(() => {
      const mockItem = { id: '1', name: 'test' };
      result.current.onOpenDialog(mockItem as any);
    });
    expect(result.current.isOpen).toBe(true);
  });
});
