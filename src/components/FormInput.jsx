import React from 'react';
import { EyeIcon, EyeOffIcon, AlertIcon } from './Icons';

export default function FormInput({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  icon,
  error,
  showPasswordToggle = false,
  isPasswordVisible = false,
  onTogglePassword,
  disabled = false,
  rightLabelAction = null,
}) {
  const inputType = showPasswordToggle ? (isPasswordVisible ? 'text' : 'password') : type;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <div className="form-label-row">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        {rightLabelAction}
      </div>

      <div className="input-wrapper">
        {icon && (
          <span className="input-icon-left" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={`form-input ${icon ? 'with-left-icon' : ''} ${showPasswordToggle ? 'with-right-toggle' : ''}`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={onTogglePassword}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            aria-pressed={isPasswordVisible}
            disabled={disabled}
          >
            {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertIcon />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
