// Tamil to Braille translation utilities
export const tamilToBraille = (tamilText) => {
  // This is a simplified mapping - in a real app, you'd have a comprehensive Tamil-Braille mapping
  const tamilBrailleMap = {
    'அ': '⠁',
    'ஆ': '⠡',
    'இ': '⠃',
    'ஈ': '⠢',
    'உ': '⠥',
    'ஊ': '⠲',
    'எ': '⠑',
    'ஏ': '⠫',
    'ஐ': '⠌',
    'ஒ': '⠕',
    'ஓ': '⠪',
    'ஔ': '⠌',
    'க': '⠅',
    'ங': '⠐⠅',
    'ச': '⠉',
    'ஞ': '⠐⠉',
    'ட': '⠙',
    'ண': '⠐⠙',
    'த': '⠞',
    'ந': '⠝',
    'ப': '⠏',
    'ம': '⠍',
    'ய': '⠽',
    'ர': '⠗',
    'ல': '⠇',
    'வ': '⠺',
    'ழ': '⠐⠇',
    'ள': '⠸⠇',
    'ற': '⠐⠗',
    'ன': '⠐⠝',
    ' ': ' ',
  };

  return tamilText
    .split('')
    .map(char => tamilBrailleMap[char] || char)
    .join('');
};

export const brailleToTamil = (brailleText) => {
  // Reverse mapping for braille to Tamil
  const brailleTamilMap = {
    '⠁': 'அ',
    '⠡': 'ஆ',
    '⠃': 'இ',
    '⠢': 'ஈ',
    '⠥': 'உ',
    '⠲': 'ஊ',
    '⠑': 'எ',
    '⠫': 'ஏ',
    '⠌': 'ஐ',
    '⠕': 'ஒ',
    '⠪': 'ஓ',
    '⠅': 'க',
    '⠉': 'ச',
    '⠙': 'ட',
    '⠞': 'த',
    '⠝': 'ந',
    '⠏': 'ப',
    '⠍': 'ம',
    '⠽': 'ய',
    '⠗': 'ர',
    '⠇': 'ல',
    '⠺': 'வ',
    ' ': ' ',
  };

  return brailleText
    .split('')
    .map(char => brailleTamilMap[char] || char)
    .join('');
};

export const generateBraillePattern = (text) => {
  // Generate a visual braille pattern for display
  const patterns = [];
  const chars = text.split('');
  
  chars.forEach(char => {
    // Each braille character is represented as a 2x3 grid of dots
    const pattern = getBraillePattern(char);
    patterns.push(pattern);
  });
  
  return patterns;
};

const getBraillePattern = (char) => {
  // Define braille patterns for Tamil characters
  const patterns = {
    'அ': [[1, 0], [0, 0], [0, 0]], // ⠁
    'ஆ': [[1, 0], [0, 0], [0, 1]], // ⠡
    'இ': [[1, 1], [0, 0], [0, 0]], // ⠃
    'ஈ': [[0, 1], [0, 0], [0, 1]], // ⠢
    'உ': [[1, 0], [0, 1], [1, 0]], // ⠥
    'த': [[0, 1], [1, 1], [1, 0]], // ⠞
    'ம': [[1, 0], [1, 1], [0, 0]], // ⠍
    'ழ': [[1, 0], [0, 1], [0, 1]], // ⠲
    // Add more patterns as needed
  };
  
  return patterns[char] || [[0, 0], [0, 0], [0, 0]];
};
