// 패치 적용 버전 목록. 맨 앞이 최신(기본 선택)이고, base는 시즌 시작 데이터라 패치노트가 없다.
// id는 클라이언트 activity_table의 VersionId. 패치노트는 patch-notes.js에서 같은 id로 찾는다.
export const versions = [
  { id: 'V3_1_1', date: '2026-12-02', data: '/js/act3autochess/data-V3_1_1.js', values: '/js/act3autochess/oath-values-V3_1_1.js' },
  { id: 'V3_1', date: '2026-11-08', data: '/js/act3autochess/data.js', values: '/js/act3autochess/oath-values.js', base: true },
];
