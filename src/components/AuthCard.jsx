import React, { useState } from 'react';
import FormInput from './FormInput';
import SocialButton from './SocialButton';
import {
  MailIcon,
  LockIcon,
  UserIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  NexoraLogoMark,
} from './Icons';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address (e.g. alex@nexora.io).';
  }
  return '';
}

function validatePassword(value, isSignup) {
  if (!value) {
    return 'Please enter your password.';
  }
  const minLength = isSignup ? 8 : 6;
  if (value.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return '';
}

function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Please enter your full name.';
  }
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters.';
  }
  return '';
}

export default function AuthCard({ onAuthSuccess }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'forgot'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [demoBanner, setDemoBanner] = useState('');
  const [successData, setSuccessData] = useState(null);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setTouched({});
    setShowPassword(false);
    setDemoBanner('');
    setSuccessData(null);
  };

  const getFieldError = (fieldName, nextValue) => {
    if (fieldName === 'email') return validateEmail(nextValue);
    if (fieldName === 'password') return validatePassword(nextValue, mode === 'signup');
    if (fieldName === 'fullName') return validateName(nextValue);
    return '';
  };

  const handleFieldChange = (fieldName, setter) => (e) => {
    const nextValue = e.target.value;
    setter(nextValue);
    setDemoBanner('');

    if (touched[fieldName] || errors[fieldName]) {
      const nextErr = getFieldError(fieldName, nextValue);
      setErrors((prev) => ({ ...prev, [fieldName]: nextErr }));
    }
  };

  const handleFieldBlur = (fieldName, currentValue) => () => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const err = getFieldError(fieldName, currentValue);
    setErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDemoBanner('');

    const nextErrors = {};
    const nextTouched = { email: true };

    const emailErr = validateEmail(email);
    if (emailErr) nextErrors.email = emailErr;

    if (mode !== 'forgot') {
      nextTouched.password = true;
      const passwordErr = validatePassword(password, mode === 'signup');
      if (passwordErr) nextErrors.password = passwordErr;
    }

    if (mode === 'signup') {
      nextTouched.fullName = true;
      const nameErr = validateName(fullName);
      if (nameErr) nextErrors.fullName = nameErr;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      if (mode === 'signin' || mode === 'signup') {
        if (onAuthSuccess) {
          onAuthSuccess({
            email: email.trim(),
            fullName: mode === 'signup' ? fullName.trim() : '',
            rememberMe,
            mode,
          });
          return;
        }
      }

      if (mode === 'signin') {
        setSuccessData({
          type: 'signin',
          title: 'Signed in (Demo Preview)',
          subtitle: 'Form validation succeeded. In a production app, you would now enter your NEXORA workspace.',
          email: email.trim(),
          rememberMe,
        });
      } else if (mode === 'signup') {
        setSuccessData({
          type: 'signup',
          title: 'Account created (Demo Preview)',
          subtitle: `Welcome aboard, ${fullName.trim()}. Your frontend onboarding preview is complete.`,
          email: email.trim(),
        });
      } else {
        setSuccessData({
          type: 'forgot',
          title: 'Reset instructions simulated',
          subtitle: 'If this were connected to an auth backend, a recovery link would be sent to your inbox.',
          email: email.trim(),
        });
      }
    }, 750);
  };

  const handleGoogleDemo = () => {
    setDemoBanner('');
    setIsGoogleLoading(true);
    setTimeout(() => {
      setIsGoogleLoading(false);
      setDemoBanner(
        'Visual demo only: Google OAuth requires a backend provider configuration and is simulated in this UI preview.'
      );
    }, 650);
  };

  const handleResetDemo = () => {
    setSuccessData(null);
    setPassword('');
    setErrors({});
    setTouched({});
    setDemoBanner('');
    setMode('signin');
  };

  const headingCopy = {
    signin: {
      title: 'Welcome back',
      subtitle: 'Sign in to continue to your NEXORA workspace.',
    },
    signup: {
      title: 'Create your account',
      subtitle: 'Start building and shipping ideas with NEXORA.',
    },
    forgot: {
      title: 'Reset password',
      subtitle: 'Enter your email address to preview the password recovery flow.',
    },
  }[mode];

  return (
    <div className="auth-card">
      {/* Mobile-only compact brand header inside/above card flow */}
      <div className="mobile-card-brand">
        <NexoraLogoMark className="mobile-logo-svg" />
        <span className="mobile-brand-name">NEXORA</span>
      </div>

      {successData ? (
        <div className="success-panel" role="status" aria-live="polite">
          <div className="success-icon-wrap">
            <CheckCircleIcon />
          </div>
          <span className="success-badge">Frontend Demo State</span>
          <h2 className="success-title">{successData.title}</h2>
          <p className="success-subtitle">{successData.subtitle}</p>

          <div className="success-details">
            <div className="success-detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{successData.email}</span>
            </div>
            {typeof successData.rememberMe === 'boolean' && (
              <div className="success-detail-row">
                <span className="detail-label">Session preference</span>
                <span className="detail-value">
                  {successData.rememberMe ? 'Remembered for 30 days' : 'Current session only'}
                </span>
              </div>
            )}
          </div>

          <button type="button" className="primary-btn" onClick={handleResetDemo}>
            <span>Return to sign in</span>
            <ArrowRightIcon />
          </button>
        </div>
      ) : (
        <>
          <div className="auth-card-header">
            <h2 className="auth-title">{headingCopy.title}</h2>
            <p className="auth-subtitle">{headingCopy.subtitle}</p>
          </div>

          {mode !== 'forgot' && (
            <>
              <SocialButton
                onClick={handleGoogleDemo}
                isLoading={isGoogleLoading}
                disabled={isSubmitting}
              />

              {demoBanner && (
                <div className="demo-banner" role="status" aria-live="polite">
                  {demoBanner}
                </div>
              )}

              <div className="auth-divider" role="separator">
                <span>or continue with email</span>
              </div>
            </>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <FormInput
                id="fullName"
                name="fullName"
                type="text"
                label="Full name"
                value={fullName}
                onChange={handleFieldChange('fullName', setFullName)}
                onBlur={handleFieldBlur('fullName', fullName)}
                placeholder="Alex Rivera"
                autoComplete="name"
                icon={<UserIcon />}
                error={errors.fullName}
                disabled={isSubmitting || isGoogleLoading}
              />
            )}

            <FormInput
              id="email"
              name="email"
              type="email"
              label="Work email"
              value={email}
              onChange={handleFieldChange('email', setEmail)}
              onBlur={handleFieldBlur('email', email)}
              placeholder="alex@company.com"
              autoComplete="email"
              icon={<MailIcon />}
              error={errors.email}
              disabled={isSubmitting || isGoogleLoading}
            />

            {mode !== 'forgot' && (
              <FormInput
                id="password"
                name="password"
                label="Password"
                value={password}
                onChange={handleFieldChange('password', setPassword)}
                onBlur={handleFieldBlur('password', password)}
                placeholder={mode === 'signup' ? 'At least 8 characters' : 'Enter your password'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                icon={<LockIcon />}
                error={errors.password}
                showPasswordToggle
                isPasswordVisible={showPassword}
                onTogglePassword={() => setShowPassword((prev) => !prev)}
                disabled={isSubmitting || isGoogleLoading}
              />
            )}

            {mode === 'signin' && (
              <div className="form-options-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    className="checkbox-native"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isSubmitting || isGoogleLoading}
                  />
                  <span className="checkbox-custom" aria-hidden="true" />
                  <span className="checkbox-text">Remember me</span>
                </label>

                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => switchMode('forgot')}
                  disabled={isSubmitting || isGoogleLoading}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className={`primary-btn ${isSubmitting ? 'is-loading' : ''}`}
              disabled={isSubmitting || isGoogleLoading}
            >
              {isSubmitting ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  <span>
                    {mode === 'signin'
                      ? 'Signing in...'
                      : mode === 'signup'
                      ? 'Creating account...'
                      : 'Sending reset link...'}
                  </span>
                </>
              ) : (
                <>
                  <span>
                    {mode === 'signin'
                      ? 'Sign in'
                      : mode === 'signup'
                      ? 'Create account'
                      : 'Send reset link'}
                  </span>
                  <ArrowRightIcon />
                </>
              )}
            </button>
          </form>

          <div className="auth-card-footer">
            {mode === 'signin' && (
              <p className="switch-prompt">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  className="text-link-btn strong"
                  onClick={() => switchMode('signup')}
                  disabled={isSubmitting || isGoogleLoading}
                >
                  Create account
                </button>
              </p>
            )}

            {mode === 'signup' && (
              <p className="switch-prompt">
                Already have an account?{' '}
                <button
                  type="button"
                  className="text-link-btn strong"
                  onClick={() => switchMode('signin')}
                  disabled={isSubmitting || isGoogleLoading}
                >
                  Sign in
                </button>
              </p>
            )}

            {mode === 'forgot' && (
              <p className="switch-prompt">
                Remembered your password?{' '}
                <button
                  type="button"
                  className="text-link-btn strong"
                  onClick={() => switchMode('signin')}
                  disabled={isSubmitting || isGoogleLoading}
                >
                  Back to sign in
                </button>
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
