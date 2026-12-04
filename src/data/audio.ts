/* "Listen and repeat": the native-speaker recordings of the alphabet
 * lessons, carried over from the former Classroom (read from the WordPress
 * lesson bodies on 4 December 2026) and self-hosted in
 * public/audio/hangul/h_L{lesson}_{n}.mp3, so playing one makes no request
 * to another host. Labels are as the Classroom showed them; recordings of
 * several words are spaced the way they are spoken. */

const L = (lesson: number, clips: string[]): { label: string; src: string }[] =>
  clips.map((label, i) => ({ label, src: `/audio/hangul/h_L${lesson}_${i + 1}.mp3` }));

export const LISTEN: Record<string, { label: string; src: string }[]> = {
  'hangul-1-10-basic-vowels': L(1, ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ']),
  'hangul-2-14-basic-consonants': L(2, ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']),
  'hangul-3-combining-letters': L(3, [
    '거리', '누나', '다리', '두부', '버스', '비', '스키', '치마', '커피', '코', '토스트', '포도', '휴지', '려', '시', '저', '토스트',
  ]),
  'hangul-4-the-placeholder-consonant': L(4, [
    '라디오', '아기', '아버지', '아파트', '야구', '어머니', '여유', '오리', '우리', '우유', '이유',
  ]),
  'hangul-5-5-double-consonants': L(5, [
    'ㄲ', 'ㄸ', 'ㅃ', 'ㅆ', 'ㅉ', '까치', '꼬리', '끄다', '따다', '또', '빠르다', '사다 싸다 자다 짜다 아파 아빠', '싸다', '쓰다', '아빠', '오빠', '코끼리', '토끼',
  ]),
  'hangul-6-11-compound-vowels': L(6, [
    'ㅐ', 'ㅒ', 'ㅔ', 'ㅖ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅢ', '교회', '도와요', '돼지', '사과', '세계', '세수', '스웨터', '시계', '얘기', '의사', '쥐', '찌개', '추워요', '카메라', '회사',
  ]),
  'hangul-7-final-consonant-batchim': L(7, [
    '겹자음 이름', '계란', '구름', '껌', '꽃', '꽃다발', '끝', '낮', '딸기', '문 감 돌 법', '박 눈 갇 말 밤 입 방', '비행기', '빵', '산', '수업', '씻다', '옷', '자음 이름', '전화', '젓가락', '짜증', '책', '컵', '태극기',
  ]),
  'hangul-8-pronunciation-rule-liaison': L(8, [
    '꺾이다', '만일', '많아요', '목요일', '발음에', '봄이 봄은 봄에', '빛은', '사람이', '앉다 앉아요', '앉으세요', '앞에', '없어요', '음악', '이것은', '일요일', '있어요', '좋다 좋아요', '좋아요',
  ]),
};
