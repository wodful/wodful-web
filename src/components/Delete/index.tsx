import { ConfirmModal } from '@/components/ConfirmModal';
import { FormField } from '@/components/ui/FormField';
import { Input } from '@/components/ui/Input';
import { useEffect, useState } from 'react';

interface IDelete {
  removedData: string;
  onClose: () => void;
  confirmDelete: () => void;
  isOpen: boolean;
  title?: string;
  /** When set, the confirm button stays disabled until this word is typed. */
  confirmationWord?: string;
}

/** Full-screen confirm modal for destructive removals. */
const DeleteData = ({
  onClose,
  removedData,
  confirmDelete,
  isOpen,
  title = 'Remover',
  confirmationWord,
}: IDelete) => {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (!isOpen) setTyped('');
  }, [isOpen]);

  const handleConfirm = () => {
    confirmDelete();
    onClose();
  };

  const canConfirm =
    !confirmationWord || typed.trim().toLowerCase() === confirmationWord.toLowerCase();

  return (
    <ConfirmModal
      isOpen={isOpen}
      title={title}
      description={`Remover ${removedData}.`}
      confirmLabel="Remover"
      tone="danger"
      confirmDisabled={!canConfirm}
      onConfirm={handleConfirm}
      onClose={onClose}
    >
      {confirmationWord ? (
        <FormField id="delete-confirmation" label={`Digite ${confirmationWord} para confirmar`}>
          <Input
            id="delete-confirmation"
            value={typed}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setTyped(event.target.value)}
          />
        </FormField>
      ) : null}
    </ConfirmModal>
  );
};

export default DeleteData;
