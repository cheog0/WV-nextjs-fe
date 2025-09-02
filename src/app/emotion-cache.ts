'use client';

import createCache from '@emotion/cache';

// key는 생성되는 style 태그의 data-emotion 속성에 사용됨
// prepend: true → <head> 가장 위에 스타일 삽입 (우선순위 보장)
const cache = createCache({ key: 'css', prepend: true });

export default cache;
