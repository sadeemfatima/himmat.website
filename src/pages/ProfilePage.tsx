import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, LogOut } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { USER_ROLES } from '../utils/auth';
import type { UserRole } from '../utils/auth';

type ProfileField = 'fullName' | 'role' | 'university';
type ProfileErrors = Partial<Record<ProfileField, string>>;

export function ProfilePage() {
  const { user, updateProfile, logout } = useHimmat();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [role, setRole] = useState<UserRole>(user?.role ?? 'Backer');
  const [university, setUniversity] = useState(user?.university ?? '');
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [savedConfirmation, setSavedConfirmation] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const universityRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  function clearFieldError(field: ProfileField) {
    setSavedConfirmation(false);
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ProfileErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter your full name.';
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = 'At least 2 characters.';
    }

    if (!role) {
      nextErrors.role = 'Choose a role.';
    }

    if (!university.trim()) {
      nextErrors.university = 'Enter your university.';
    } else if (university.trim().length < 2) {
      nextErrors.university = 'At least 2 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSavedConfirmation(false);
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.university) universityRef.current?.focus();
      return;
    }

    updateProfile({ fullName, role, university });
    setErrors({});
    setSavedConfirmation(true);
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <section className="bg-[#F7F8FA] py-12 lg:py-16 min-h-[calc(100vh-72px)]">
      <div className="max-w-[560px] mx-auto px-4 sm:px-6 space-y-6 text-left">
        <div className="space-y-1">
          <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111827]">
            Profile
          </h1>
          <p className="text-[16px] text-[#6B7280]">
            Update your account details stored in this browser.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-lg border border-[#E5E7EB] p-6 sm:p-8 space-y-5"
        >
          {savedConfirmation && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] px-4 py-3 text-[14px] font-medium text-[#111827]"
            >
              <CheckCircle2 size={16} strokeWidth={1.75} className="text-[#0B6B4F] shrink-0" aria-hidden="true" />
              <span>Changes saved.</span>
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="profile-email"
              className="block text-[14px] font-medium text-[#111827]"
            >
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={user.email}
              readOnly
              aria-readonly="true"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[14px] text-[#6B7280] cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-name"
              className="block text-[14px] font-medium text-[#111827]"
            >
              Full name
            </label>
            <input
              ref={nameRef}
              id="profile-name"
              type="text"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                clearFieldError('fullName');
              }}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'profile-name-error' : undefined}
              className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] bg-white ${
                errors.fullName ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
              }`}
            />
            {errors.fullName && (
              <p
                id="profile-name-error"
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
              htmlFor="profile-role"
              className="block text-[14px] font-medium text-[#111827]"
            >
              Role
            </label>
            <select
              id="profile-role"
              value={role}
              onChange={(event) => {
                setRole(event.target.value as UserRole);
                clearFieldError('role');
              }}
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? 'profile-role-error' : undefined}
              className="w-full min-h-[44px] px-3 rounded-lg border border-[#E5E7EB] bg-white text-[14px] text-[#111827] cursor-pointer"
            >
              {USER_ROLES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.value}
                </option>
              ))}
            </select>
            {errors.role && (
              <p
                id="profile-role-error"
                role="alert"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
              >
                <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.role}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="profile-university"
              className="block text-[14px] font-medium text-[#111827]"
            >
              University
            </label>
            <input
              ref={universityRef}
              id="profile-university"
              type="text"
              value={university}
              onChange={(event) => {
                setUniversity(event.target.value);
                clearFieldError('university');
              }}
              aria-invalid={Boolean(errors.university)}
              aria-describedby={errors.university ? 'profile-uni-error' : undefined}
              placeholder="LUMS, Lahore"
              className={`w-full min-h-[44px] px-3.5 rounded-lg border text-[16px] text-[#111827] placeholder:text-[#6B7280] bg-white ${
                errors.university ? 'border-[#B42318] bg-[#FEF3F2]/50' : 'border-[#E5E7EB]'
              }`}
            />
            {errors.university && (
              <p
                id="profile-uni-error"
                role="alert"
                className="flex items-start gap-1.5 text-[14px] font-medium text-[#B42318]"
              >
                <AlertCircle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errors.university}</span>
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer"
            >
              Save changes
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#FEF3F2] text-[#B42318] text-[14px] font-medium whitespace-nowrap transition-colors cursor-pointer sm:ml-auto"
            >
              <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Log out</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
