import { useEffect, useState } from 'react';
import Text from './Text.js';
import Link from './Link.js';

export default function Email({ user, domain }) {
  const [ready, setReady] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => setReady(true), []);

  const arm = () => setArmed(true);

  return (
    <Link
      arrow={false}
      href={armed ? `mailto:${user}@${domain}` : '#contact'}
      onFocus={arm}
      onHoverIn={arm}
      onPressIn={arm}
      variant="email"
    >
      {ready && (
        <>
          {user}
          <Text style={{ display: 'none' }}>nospam</Text>
          {'@'}
          {domain}
        </>
      )}
    </Link>
  );
}
