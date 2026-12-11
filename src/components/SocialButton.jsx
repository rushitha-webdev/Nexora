import React from 'react';
import { GoogleIcon } from './Icons';

export default function SocialButton({ onClick, isLoading, disabled }) {
  return (
    <button
      type="button"
      className={`social-btn ${isLoading ? 'is-loading' : ''}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <span className="btn-spinner dark" aria-hidden="true" />
      ) : (
        <GoogleIcon />
      )}
      <span>{isLoading ? 'Simulating Google Sign-In...' : 'Continue with Google'}</span>
      <span className="demo-tag">Demo</span>
    </button>
  );
}
