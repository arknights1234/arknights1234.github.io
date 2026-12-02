// 패치 적용 버전 목록. 맨 앞이 최신(기본 선택)이고, base는 시즌 시작 데이터라 패치노트가 없다.
// id는 클라이언트 activity_table의 VersionId(?v= 값과 patch-notes.js 키로 쓴다). label은 화면에 보이는 버전 번호.
export const versions = [
  { id: 'V3_1_1', label: '1.0.1', date: '2026-12-02', data: '/js/act3autochess/data-V3_1_1.js', values: '/js/act3autochess/oath-values-V3_1_1.js' },
  { id: 'V3_1', label: '1.0.0', date: '2026-11-08', data: '/js/act3autochess/data.js', values: '/js/act3autochess/oath-values.js', base: true },
];
