import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import {
  USER_ROLES,
  evaluatePasswordStrength,
  getSafeRedirectPath,
  isValidEmail,
} from '../utils/auth';
import type { UserRole } from '../utils/auth';

type SignUpField = 'fullName' | 'email' | 'password' | 'confirmPassword' | 'role';
type SignUpErrors = Partial<Record<SignUpField, string>>;

interface RedirectState {
  from?: string;
  reason?: string;
}

export function SignUpPage() {
  const { signup } = useHimmat();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectState = (location.state as RedirectState | null) ?? null;
  const targetPath = getSafeRedirectPath(redirectState?.from, '/dashboard');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const firstRoleRef = useRef<HTMLInputElement>(null);

  const strength = evaluatePasswordStrength(password);

  function clearFieldError(field: SignUpField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: SignUpErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'At least 2 characters.';
    }

    if (!email.trim()) {
      nextErrors.email = 'Enter your email.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Create a password.';
    } else if (password.length < 8) {
      nextErrors.password = 'At least 8 characters.';
    } else if (!/\d/.test(password)) {
      nextErrors.password = 'Include at least 1 number.';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!role) {
      nextErrors.role = 'Choose a role.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.password) passwordRef.current?.focus();
      else if (nextErrors.confirmPassword) confirmRef.current?.focus();
      else if (nextErrors.role) firstRoleRef.current?.focus();
      return;
    }

    const result = signup({
      fullName,
      email,
      password,
      role: role as UserRole,
    });

    if (!result.ok && result.fieldError) {
      setErrors({ [result.fieldError.field]: result.fieldError.message });
      if (result.fieldError.field === 'email') emailRef.current?.focus();
      else passwordRef.current?.focus();
      return;
    }

    navigate(targetPath, { replace: true });
  }

  return (
    <section className="bg-[#F7F8FA] py-16 lg:py-24 min-h-[calc(100vh-72px)]">
      <div className="max-w-[500px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-lg border border-[#E5E7EB] p-6 sm:p-8 space-y-6 text-left">
          <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Sign up
          </h1>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="signup-name"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Full name
              </label>
              <input
                ref={fullNameRef}
                id="signup-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  clearFieldError('fullName');
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'signup-name-error' : undefined}
                placeholder="Ayesha Siddiqui"
                className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                  errors.fullName ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                }`}
              />
              {errors.fullName && (
                <p
                  id="signup-name-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="signup-email"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Email
              </label>
              <input
                ref={emailRef}
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'signup-email-error' : undefined}
                placeholder="you@university.edu.pk"
                className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                  errors.email ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                }`}
              />
              {errors.email && (
                <p
                  id="signup-email-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="signup-password"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  ref={passwordRef}
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => {
                    const nextVal = event.target.value;
                    setPassword(nextVal);
                    clearFieldError('password');
                    if (confirmPassword && nextVal === confirmPassword) {
                      clearFieldError('confirmPassword');
                    }
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password
                      ? 'signup-password-error signup-password-strength'
                      : 'signup-password-strength'
                  }
                  placeholder="8+ chars with a number"
                  className={`w-full min-h-[44px] pl-3.5 pr-12 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                    errors.password ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-0.5 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </div>

              {errors.password && (
                <p
                  id="signup-password-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.password}</span>
                </p>
              )}

              <div id="signup-password-strength" className="space-y-1.5 pt-1">
                <div
                  role="progressbar"
                  aria-label="Password strength"
                  aria-valuenow={strength.score}
                  aria-valuemin={0}
                  aria-valuemax={4}
                  className="grid grid-cols-4 gap-1.5"
                >
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className="h-1.5 rounded-[4px] transition-colors"
                      style={{
                        backgroundColor:
                          strength.score >= level ? strength.barColor : '#E5E7EB',
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 text-[14px]">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        strength.hasMinLength ? 'text-[#0B6B4F] font-medium' : 'text-[#6B7280]'
                      }`}
                    >
                      {strength.hasMinLength && <Check size={14} strokeWidth={2} aria-hidden="true" />}
                      8+ chars
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        strength.hasNumber ? 'text-[#0B6B4F] font-medium' : 'text-[#6B7280]'
                      }`}
                    >
                      {strength.hasNumber && <Check size={14} strokeWidth={2} aria-hidden="true" />}
                      1 number
                    </span>
                  </div>
                  {strength.score > 0 && (
                    <span
                      aria-live="polite"
                      className="font-medium"
                      style={{ color: strength.barColor }}
                    >
                      {strength.label}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="signup-confirm"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Confirm password
              </label>
              <div className="relative flex items-center">
                <input
                  ref={confirmRef}
                  id="signup-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    clearFieldError('confirmPassword');
                  }}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
                  placeholder="Repeat password"
                  className={`w-full min-h-[44px] pl-3.5 pr-12 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                    errors.confirmPassword ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  aria-pressed={showConfirm}
                  className="absolute right-0.5 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  {showConfirm ? (
                    <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p
                  id="signup-confirm-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>

            <fieldset
              aria-describedby={errors.role ? 'signup-role-error' : undefined}
              className="space-y-2 border-0 p-0 m-0"
            >
              <legend className="text-[14px] font-medium text-[#111827] mb-2">
                Role
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {USER_ROLES.map((item, idx) => {
                  const selected = role === item.value;
                  return (
                    <label
                      key={item.value}
                      className={`flex items-center gap-2 min-h-[44px] px-3 rounded-lg border cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#0B6B4F] bg-[#F7F8FA] text-[#111827]'
                          : errors.role
                            ? 'border-[#B42318] bg-white hover:bg-[#F7F8FA]'
                            : 'border-[#E5E7EB] bg-white hover:border-[#6B7280]'
                      }`}
                    >
                      <input
                        ref={idx === 0 ? firstRoleRef : undefined}
                        type="radio"
                        name="role"
                        value={item.value}
                        checked={selected}
                        onChange={() => {
                          setRole(item.value);
                          clearFieldError('role');
                        }}
                        className="h-4 w-4 accent-[#0B6B4F] shrink-0"
                      />
                      <span className="text-[14px] font-medium text-[#111827]">
                        {item.value}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.role && (
                <p
                  id="signup-role-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.role}</span>
                </p>
              )}
            </fieldset>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium transition-colors cursor-pointer mt-2"
            >
              Create account
            </button>
          </form>

          <p className="text-[14px] text-[#6B7280] pt-4 border-t border-[#E5E7EB]">
            Have an account?{' '}
            <Link
              to="/login"
              state={redirectState}
              className="inline-flex items-center min-h-[44px] px-1 font-medium text-[#0B6B4F] underline underline-offset-4 hover:text-[#08523D]"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
