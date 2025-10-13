import { memo } from "react";
// import Button from "../buttons/Button";
import "./popups.css";
import Button from "../buttons/Button";

/**
 * @typedef {Object} divProps
 * @property {boolean} isOpen
 * @property {string} [heading]
 * @property {string} [confirmText]
 * @property {string} [cancelText]
 * @property {() => void} [onConfirm]
 * @property {() => void} [onClose]
 * @property {React.ButtonHTMLAttributes<HTMLButtonElement>} [confirmButtonProps]
 * @property {React.ButtonHTMLAttributes<HTMLButtonElement>} [closeButtonProps]
 */

/**
 * @param {divProps} props
 */
const ConfirmPopUp = ({
  isOpen = false,
  heading = "",
  confirmText = "",
  cancelText = "",
  onConfirm = () => {},
  onClose = () => {},
  confirmButtonProps = {},
  closeButtonProps = {},
  ...props
}) => {
  if (!isOpen) return null;

  return (
    <div className="overlay" role="dialog" {...props} onClick={onClose}>
      <div className="popup">
        <h1>{heading || "هل انت متأكد من القيام بذلك؟"}</h1>
        <div>
          <Button {...confirmButtonProps} onClick={onConfirm} type="button">
            {confirmText || "نعم"}
          </Button>
          <Button
            {...closeButtonProps}
            onClick={onClose}
            btnType="delete"
            type="button"
          >
            {cancelText || "لا"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default memo(ConfirmPopUp);
