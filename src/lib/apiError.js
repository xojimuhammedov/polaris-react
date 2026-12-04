/**
 * Server xatosini (axios error) tarjima kalitlariga aylantiradi.
 *
 * Natija: { status, formError, fieldErrors: { [maydon]: kalit } }
 * Kalit — "errors.*" tarjima kaliti, parametrlar bilan: "errors.min_length?count=8".
 * Uni ko‘rsatish uchun translateError(t, kalit) dan foydalaning.
 *
 * Server xabarlari inglizcha keladi (class-validator): "phone must be a valid ...",
 * "password must be longer than or equal to 8 characters" va h.k.
 * Validatsiyada `message` massiv, boshqa hollarda matn.
 */

const key = (name, params) => {
  if (!params) return `errors.${name}`;
  return `errors.${name}?${new URLSearchParams(params).toString()}`;
};

/** class-validator xabarini maydon + kalitga ajratish */
function parseValidationMessage(msg) {
  const text = String(msg || '').trim();
  const lower = text.toLowerCase();

  const unknownProp = /^property (\w+) should not exist/i.exec(text);
  if (unknownProp) return { field: unknownProp[1], key: key('invalid') };

  // class-validator xabari doim maydon nomidan boshlanadi: "full_name should not be empty"
  const field = /^([a-z_][\w.]*)\s/i.exec(text)?.[1];
  const num = (re) => re.exec(text)?.[1];

  let k;
  if (/should not be empty|must not be empty|is required/.test(lower)) k = key('required');
  else if (/phone number/.test(lower)) k = key('phone_invalid');
  else if (/must be an email/.test(lower)) k = key('email_invalid');
  else if (/longer than or equal to/.test(lower)) k = key('min_length', { count: num(/equal to (\d+)/) });
  else if (/shorter than or equal to/.test(lower)) k = key('max_length', { count: num(/equal to (\d+)/) });
  else if (/must be a uuid/.test(lower)) k = key('invalid');
  else if (/must match .* regular expression/.test(lower)) k = key('format_invalid');
  else k = key('invalid');

  return { field, key: k };
}

/** Matnli xabarni (409, 400, 429 ...) tarjima kalitiga aylantirish */
function parseTextMessage(status, text, context) {
  const lower = String(text || '').toLowerCase();

  if (status === 409) {
    if (/already verified/.test(lower)) return { formError: key('phone_already_verified') };
    if (/phone/.test(lower)) return { field: 'phone', key: key('phone_taken') };
    if (/email/.test(lower)) return { field: 'email', key: key('email_taken') };
    return { formError: key('conflict') };
  }

  if (status === 400 && /invalid or expired code|code/.test(lower)) {
    return { field: 'code', key: key('code_invalid') };
  }
  if (status === 400 && /watch the lesson video/.test(lower)) return { formError: key('watch_video_first') };

  if (status === 401) {
    return { formError: key(context === 'login' ? 'invalid_credentials' : 'unauthorized') };
  }
  if (status === 403) {
    if (context === 'login' || /blocked|inactive|disabled/.test(lower)) return { formError: key('account_blocked') };
    return { formError: key('forbidden') };
  }
  if (status === 429) {
    const seconds = /(\d+)\s*seconds?/.exec(text)?.[1];
    return { formError: seconds ? key('wait_seconds', { count: seconds }) : key('too_many_requests') };
  }
  if (status === 404) return { formError: key('not_found') };
  if (status === 413) return { formError: key('file_too_large') };
  if (status === 415) return { formError: key('file_type') };
  if (status === 503) return { formError: key('service_unavailable') };
  if (status >= 500) return { formError: key('server') };
  return { formError: key('unknown') };
}

/**
 * @param {unknown} error  axios xatosi
 * @param {{ context?: 'login' | string, fields?: Record<string, string> }} options
 *   fields — server maydon nomini forma maydoniga moslash: { full_name: 'firstName' }.
 *   Formada yo‘q maydon xatosi formError sifatida qaytadi.
 */
export function parseApiError(error, { context, fields } = {}) {
  const result = { status: 0, formError: null, fieldErrors: {} };
  if (!error) return result;

  if (!error.response) {
    result.formError = key('network');
    return result;
  }

  const { status, data } = error.response;
  result.status = status;
  const message = data?.message;
  const mapField = (f) => (fields && f in fields ? fields[f] : null);

  const put = (field, k) => {
    const target = field ? mapField(field) : null;
    if (target) {
      if (!result.fieldErrors[target]) result.fieldErrors[target] = k;
    } else if (!result.formError) {
      result.formError = k;
    }
  };

  if (Array.isArray(message)) {
    message.forEach((m) => {
      const { field, key: k } = parseValidationMessage(m);
      put(field, k);
    });
    if (!result.formError && Object.keys(result.fieldErrors).length === 0) result.formError = key('validation');
    return result;
  }

  const parsed = parseTextMessage(status, message, context);
  if (parsed.formError) result.formError = parsed.formError;
  else put(parsed.field, parsed.key);
  return result;
}

/** RHF formasiga server xatolarini qo‘yish; formError qaytaradi */
export function applyApiError(error, setError, options) {
  const { fieldErrors, formError } = parseApiError(error, options);
  Object.entries(fieldErrors).forEach(([field, message], i) => {
    setError(field, { type: 'server', message }, { shouldFocus: i === 0 });
  });
  return formError;
}

/** "errors.min_length?count=8" → t('errors.min_length', { count: 8 }) */
export function translateError(t, message) {
  if (!message) return '';
  const [k, query] = String(message).split('?');
  const params = Object.fromEntries(new URLSearchParams(query || ''));
  if (params.count) params.count = Number(params.count);
  return t(k, params);
}
