module.exports = {
  extends: ['@commitlint/config-conventional'],
  
  rules: {
    // Type 규칙
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'build',
        'ci',
        'chore',
        'revert'
      ]
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    
    // Scope 규칙
    'scope-case': [2, 'always', 'lower-case'],
    
    // Subject 규칙
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'], // 마침표 금지
    'subject-case': [0], // 대소문자 규칙 비활성화 (한글 지원)
    'subject-max-length': [2, 'always', 70],
    
    // Header 규칙
    'header-max-length': [2, 'always', 100],
    
    // Body 규칙
    'body-leading-blank': [2, 'always'],
    'body-max-line-length': [2, 'always', 100],
    
    // Footer 규칙
    'footer-leading-blank': [2, 'always'],
    'footer-max-line-length': [2, 'always', 100]
  }
};