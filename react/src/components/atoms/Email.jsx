import { useEffect, useState } from 'react';
// Email address that is harder for bots to scrape. The address is stored as separate `user` and
// `domain` parts (no "@" anywhere in the data or the bundle), and:
//   - the text is only assembled in the browser after the page loads
//   - a hidden decoy span sits inside the text, so bots that read the raw text get a wrong address;
//     people see, and copy, the real one
//   - the mailto: link is only set when someone hovers, focuses or touches the link
// This stops simple harvesters. A bot that runs a full browser and imitates a user can still read it.
export default function Email({ user, domain, className = 'contact__email' }) {
  const [ready, setReady] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => setReady(true), []);
  const arm = () => setArmed(true);
  return (
    <a
      className={className}
      href={armed ? `mailto:${user}@${domain}` : '#contact'}
      onMouseEnter={arm} onFocus={arm} onTouchStart={arm}
    >
      {ready && <>{user}<span hidden>nospam</span>&#64;{domain}</>}
    </a>
  );
}
