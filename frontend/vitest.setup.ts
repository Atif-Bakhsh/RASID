import { configure } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);

// The default of one second is too short on a busy CI runner.
configure({ asyncUtilTimeout: 4000 });
