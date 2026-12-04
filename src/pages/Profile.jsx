import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import Icon from '../components/Icon.jsx';
import CabinetLayout, { Bar, useSignOut } from '../components/CabinetLayout.jsx';
import { FormAlert, TextField, rules } from '../components/AuthLayout.jsx';
import PasswordReset from '../components/PasswordReset.jsx';
import { COURSE } from '../data/course.js';
import { formatDate } from '../i18n/index.js';
import { formatPhone } from '../lib/api.js';
import { applyApiError, parseApiError } from '../lib/apiError.js';
import { initialsOf, useCountdown, useMe, useSendPhoneCode, useVerifyPhone } from '../lib/auth.js';

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { data: me, isLoading, isError, error, refetch } = useMe();
  const { signOut, pending: signingOut } = useSignOut();
  const [passwordDone, setPasswordDone] = useState(false);
  const lng = i18n.language;

  return (
    <>
      <Seo title={t('profile.seoTitle')} path="/kabinet/profil" noindex />
      <CabinetLayout>
        <div className="topbar">
          <div className="topbar__greet">
            <h1>{t('profile.title')}</h1>
            <p>{t('profile.text')}</p>
          </div>
        </div>

        {isError && (
          <div className="panel" style={{ gap: 14 }}>
            <FormAlert message={parseApiError(error).formError || 'profile.loadError'} />
            <div><button type="button" className="btn btn--outline" onClick={() => refetch()}>{t('profile.retry')}</button></div>
          </div>
        )}

        <section aria-label={t('profile.card')} className="acc-hero" aria-busy={isLoading}>
          <div className="acc-hero__photo">
            <span aria-hidden="true">{initialsOf(me?.full_name) || <Icon name="user" size={36} />}</span>
          </div>
          <div className="acc-hero__info">
            <span className="kicker">{me ? t(`cabinet.roles.${me.role}`, { defaultValue: me.role }) : ' '}</span>
            <h2 className="acc-hero__name">{me?.full_name || <span className="skeleton" style={{ width: 240, height: 30 }} />}</h2>
            {me && (
              <div className="acc-hero__meta">
                <span><Icon name="phone" size={15} strokeWidth={1.7} />+998 {formatPhone(me.phone)}</span>
                <VerifiedBadge verified={Boolean(me.phone_verified_at)} />
                <span><Icon name="calendar" size={15} strokeWidth={1.7} />{t('profile.since', { date: formatDate(me.created_at, lng) })}</span>
              </div>
            )}
          </div>
          <div className="acc-hero__course">
            <div className="row-between fs-14">
              <span className="fw-6">{COURSE.title}</span>
              <span className="muted">{COURSE.progress}%</span>
            </div>
            <Bar value={COURSE.progress} accent label={t('profile.courseProgress')} />
            <span className="fs-13 muted">
              {t('profile.lessonsLine', { done: COURSE.lessonsDone, total: COURSE.lessonsTotal, score: COURSE.avgScore })}
            </span>
          </div>
        </section>

        <div className="cols">
          <div className="cols__main">
            <section className="panel acc-panel" aria-labelledby="malumot-title">
              <div className="acc-panel__head">
                <h2 id="malumot-title" className="title t-22">{t('profile.info.title')}</h2>
                <p className="fs-14 muted" style={{ margin: 0 }}>{t('profile.info.text')}</p>
              </div>
              <dl className="info-list">
                <InfoRow label={t('profile.info.fullName')} value={me?.full_name} loading={isLoading} />
                <InfoRow
                  label={t('profile.info.phone')}
                  value={me && `+998 ${formatPhone(me.phone)}`}
                  extra={me && <VerifiedBadge verified={Boolean(me.phone_verified_at)} />}
                  loading={isLoading}
                />
                <InfoRow label={t('profile.info.email')} value={me?.email} loading={isLoading} />
                <InfoRow label={t('profile.info.role')} value={me && t(`cabinet.roles.${me.role}`, { defaultValue: me.role })} loading={isLoading} />
                <InfoRow
                  label={t('profile.info.createdAt')}
                  value={me && formatDate(me.created_at, lng, { day: 'numeric', month: 'long', year: 'numeric' })}
                  loading={isLoading}
                />
                <InfoRow
                  label={t('profile.info.lastLogin')}
                  value={me?.last_login_at && formatDate(me.last_login_at, lng, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                  loading={isLoading}
                />
              </dl>
              <p className="fs-13 muted" style={{ margin: 0 }}>{t('profile.info.readonlyNote')}</p>
            </section>

            <section className="panel acc-panel" aria-labelledby="parol-title">
              <div className="acc-panel__head">
                <h2 id="parol-title" className="title t-22">{t('profile.password.title')}</h2>
                <p className="fs-14 muted" style={{ margin: 0 }}>{t('profile.password.text')}</p>
              </div>
              {passwordDone && <FormAlert tone="success" message="profile.password.success" />}
              {me && (
                <PasswordReset
                  key={passwordDone ? 'done' : 'idle'}
                  fixedPhone={me.phone}
                  idPrefix="p"
                  compact
                  onSuccess={() => setPasswordDone(true)}
                />
              )}
            </section>
          </div>

          <div className="cols__side">
            <PhoneVerify me={me} />

            <section className="panel" aria-labelledby="hisob-title">
              <h2 id="hisob-title" className="title t-22">{t('profile.account.title')}</h2>
              <Link to="/kabinet" className="acc-link">
                <Icon name="book" size={18} strokeWidth={1.6} />{t('profile.account.courses')}
                <Icon name="arrowRight" size={16} strokeWidth={1.8} />
              </Link>
              <button type="button" className="btn btn--outline btn--block" onClick={signOut} disabled={signingOut} aria-busy={signingOut}>
                <Icon name="logout" size={18} strokeWidth={1.6} />{t('common.logout')}
              </button>
            </section>
          </div>
        </div>
      </CabinetLayout>
    </>
  );
}

function InfoRow({ label, value, extra, loading }) {
  const { t } = useTranslation();
  return (
    <div>
      <dt>{label}</dt>
      {loading ? (
        <dd><span className="skeleton" style={{ width: '70%', height: 18 }} /></dd>
      ) : (
        <dd className={value ? '' : 'is-empty'}>{value || t('profile.info.empty')}{extra}</dd>
      )}
    </div>
  );
}

function VerifiedBadge({ verified }) {
  const { t } = useTranslation();
  return (
    <span className={`badge-status ${verified ? 'badge-status--ok' : 'badge-status--warn'}`}>
      <Icon name={verified ? 'check' : 'clock'} size={13} strokeWidth={2.2} />
      {verified ? t('profile.verified') : t('profile.notVerified')}
    </span>
  );
}

/** POST /auth/phone/send-code → POST /auth/phone/verify */
function PhoneVerify({ me }) {
  const { t, i18n } = useTranslation();
  const send = useSendPhoneCode();
  const verify = useVerifyPhone();
  const { refetch } = useMe();
  const [resendLeft, setResendLeft] = useCountdown();
  const [sent, setSent] = useState(null); // { debug_code? }
  const [formError, setFormError] = useState(null);
  const [justVerified, setJustVerified] = useState(false);
  const { register, handleSubmit, setError, reset, formState: { errors } } = useForm({ mode: 'onTouched', defaultValues: { code: '' } });

  const requestCode = () => {
    setFormError(null);
    send.mutate(undefined, {
      onSuccess: (data) => {
        setSent(data || {});
        setResendLeft(data?.resend_in ?? 60);
      },
      onError: (err) => {
        // 409 — allaqachon tasdiqlangan: profilni yangilaymiz
        if (err?.response?.status === 409) refetch();
        setFormError(applyApiError(err, () => {}));
      }
    });
  };

  const onVerify = handleSubmit((v) => {
    setFormError(null);
    verify.mutate(
      { code: v.code.trim() },
      {
        onSuccess: () => {
          reset();
          setSent(null);
          setJustVerified(true);
        },
        onError: (err) => setFormError(applyApiError(err, setError, { fields: { code: 'code' } }))
      }
    );
  });

  const verifiedAt = me?.phone_verified_at;

  return (
    <section className="panel" aria-labelledby="tasdiq-title" style={{ gap: 16 }}>
      <div className="row-between" style={{ gap: 10, flexWrap: 'wrap' }}>
        <h2 id="tasdiq-title" className="title t-22">{t('profile.verify.title')}</h2>
        {me && <VerifiedBadge verified={Boolean(verifiedAt)} />}
      </div>

      {verifiedAt ? (
        <>
          {justVerified && <FormAlert tone="success" message="profile.verify.success" />}
          <p className="fs-14 muted" style={{ margin: 0 }}>
            {t('profile.verify.doneText', { date: formatDate(verifiedAt, i18n.language, { day: 'numeric', month: 'long', year: 'numeric' }) })}
          </p>
        </>
      ) : (
        <>
          <p className="fs-14 muted" style={{ margin: 0 }}>{t('profile.verify.text')}</p>
          <FormAlert message={formError} />

          {!sent ? (
            <button type="button" className="btn btn--ink btn--block" onClick={requestCode} disabled={!me || send.isPending} aria-busy={send.isPending}>
              <Icon name="phone" size={16} strokeWidth={1.8} />
              {send.isPending ? t('profile.verify.sending') : t('profile.verify.send')}
            </button>
          ) : (
            <form className="stack" style={{ gap: 14 }} onSubmit={onVerify} noValidate>
              <p className="fs-14" style={{ margin: 0 }}>{t('profile.verify.sent', { phone: formatPhone(me?.phone) })}</p>
              {sent.debug_code && <FormAlert tone="info" message={`auth.forgot.debugCode?code=${sent.debug_code}`} />}
              <TextField
                id="v-code"
                label={t('profile.verify.code')}
                placeholder={t('profile.verify.codePlaceholder')}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                error={errors.code}
                aside={
                  <button type="button" className="btn-link" disabled={resendLeft > 0 || send.isPending} onClick={requestCode}>
                    {resendLeft > 0 ? t('auth.forgot.resendIn', { count: resendLeft }) : t('auth.forgot.resend')}
                  </button>
                }
                {...register('code', rules.code)}
              />
              <button type="submit" className="btn btn--ink btn--block" disabled={verify.isPending} aria-busy={verify.isPending}>
                {verify.isPending ? t('profile.verify.submitting') : t('profile.verify.submit')}
              </button>
            </form>
          )}
        </>
      )}
    </section>
  );
}
