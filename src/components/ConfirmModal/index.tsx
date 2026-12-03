import type { ReactNode } from 'react';
import ComponentModal, { ModalFooter } from '@/components/ComponentModal';
import { Button } from '@/components/ui/Button';

type ConfirmTone = 'primary' | 'danger';

type ConfirmModalProps = {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: ConfirmTone;
  isLoading?: boolean;
  confirmDisabled?: boolean;
  children?: ReactNode;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmModal({
  isOpen,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancelar',
  tone = 'primary',
  isLoading = false,
  confirmDisabled = false,
  children,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <ComponentModal
      isOpen={isOpen}
      title={title}
      size="sm"
      onClose={onClose}
      footer={
        <ModalFooter>
          <Button
            type="button"
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={tone === 'danger' ? 'danger' : 'primary'}
            className="w-full sm:w-auto"
            onClick={onConfirm}
            isLoading={isLoading}
            disabled={isLoading || confirmDisabled}
          >
            {confirmLabel}
          </Button>
        </ModalFooter>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-slate-700">{description}</p>
        {children}
      </div>
    </ComponentModal>
  );
}
