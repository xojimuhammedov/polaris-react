import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Seo from '../seo/Seo.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordReset from '../components/PasswordReset.jsx';

export default function ForgotPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <Seo title={t('auth.forgot.seoTitle')} path="/parolni-tiklash" noindex />
      <AuthLayout
        eyebrow={t('auth.forgot.eyebrow')}
        title={t('auth.forgot.title')}
        emphasis={t('auth.forgot.emphasis')}
        text={t('auth.forgot.text')}
        perks={t('auth.forgot.perks', { returnObjects: true })}
        back={{ to: '/kirish', label: t('auth.forgot.backToLogin') }}
      >
        <div className="auth-form auth-form--narrow" role="region" aria-labelledby="tiklash-title">
          <div className="auth-form__head">
            <h1 id="tiklash-title" className="auth-form__title">{t('auth.forgot.heading')}</h1>
            <p className="auth-form__sub">{t('auth.forgot.subPhone')}</p>
          </div>
          <PasswordReset idPrefix="fp" onSuccess={() => navigate('/kabinet', { replace: true })} />
        </div>
      </AuthLayout>
    </>
  );
}
