import { Exam } from '../types';

export const TOPIK_I_READING_SAMPLE: Exam = {
  id: 'topik1-reading-sample-01',
  title: 'TOPIK I \u2013 \uc77d\uae30 \u0110\u1ecdc hi\u1ec3u (M\u1eabu)',
  examNo: 'S-01',
  level: 'TOPIK I',
  skill: 'Reading',
  durationSeconds: 10 * 60,
  totalScore: 50,
  questions: [
    {
      id: 'q-s01-001', questionNo: 1, type: 'blank',
      prompt: '\uc800\ub294 \ud559\uad50\uc5d0 ( \u2460 )(\uc73c)\ub85c \uac11\ub2c8\ub2e4.',
      answer: 'A', score: 10,
      choices: [
        { id: 'A', content: '\ubc84\uc2a4' },
        { id: 'B', content: '\uc758\uc790' },
        { id: 'C', content: '\uc2dc\uc7a5' },
        { id: 'D', content: '\uc0ac\uc804' },
      ],
      explanation: '"\ubc84\uc2a4\ub85c \uac11\ub2c8\ub2e4" \u2014 \u0111i h\u1ecdc b\u1eb1ng xe bu\xedt.',
    },
    {
      id: 'q-s01-002', questionNo: 2, type: 'grammar',
      prompt: '\ud53c\uacf4( \u2460 ) \uc77c\uc9c1 \uc78a\uc5b4\uc694.',
      answer: 'B', score: 10,
      choices: [
        { id: 'A', content: '-\uace0' },
        { id: 'B', content: '-\uc544\uc11c' },
        { id: 'C', content: '-\uc9c0\ub9cc' },
        { id: 'D', content: '-\ub7ec' },
      ],
      explanation: '\ud53c\uacf4\ud574\uc11c \uc77c\uc9c1 \uc78a\uc5b4\uc694 \u2014 V\xec m\u1ec7t n\xean ng\u1ee7 s\u1edbm.',
    },
    {
      id: 'q-s01-003', questionNo: 3, type: 'reading',
      passage: '\ud3b8\uc758\uc810\n24\uc2dc\uac04 \uc601\uc5c5\n\uc74c\ub8cc, \uacfc\uc790, \ub77c\uba74 \ud310\ub9e4',
      prompt: '\uc774 \uae00\uc758 \ub0b4\uc6a9\uacfc \uac19\uc740 \uac83\uc744 \uace0\ub974\uc2ed\uc2dc\uc624.',
      answer: 'C', score: 10,
      choices: [
        { id: 'A', content: '\uc774 \uac00\uac8c\ub294 \ub099\uc5d0\ub9cc \uc5fd\ub2c8\ub2e4.' },
        { id: 'B', content: '\uc774 \uac00\uac8c\uc5d0\uc11c \uc637\uc744 \uc0bd\ub2c8\ub2e4.' },
        { id: 'C', content: '\uc774 \uac00\uac8c\ub294 \ud558\ub8e8 \uc885\uc77c \uc5fd\ub2c8\ub2e4.' },
        { id: 'D', content: '\uc774 \uac00\uac8c\uc5d0\uc11c \uac00\uad6c\ub97c \ud30d\ub2c8\ub2e4.' },
      ],
      explanation: '24\uc2dc\uac04 \uc601\uc5c5 = m\u1edf c\u1eeda c\u1ea3 ng\xe0y.',
    },
    {
      id: 'q-s01-004', questionNo: 4, type: 'reading',
      passage: '\uc800\ub294 \ub9e4\uc77c \uc544\uce68 \uacf5\uc6d0\uc5d0\uc11c \uc6b4\ub3d9\ud569\ub2c8\ub2e4. \uc6b4\ub3d9\uc744 \ud558\uba74 \uac74\uac15\ud574\uc9d1\ub2c8\ub2e4. \uadf8\ub798\uc11c \uc800\ub294 \uc6b4\ub3d9\uc744 \uc88b\uc544\ud569\ub2c8\ub2e4.',
      prompt: '\uc774 \uae00\uc758 \uc911\uc2ec \ub0b4\uc6a9\uc740 \ubb34\uc5c7\uc785\ub2c8\uae4c?',
      answer: 'C', score: 10,
      choices: [
        { id: 'A', content: '\uacf5\uc6d0\uc774 \uc9d1 \uadfc\uccab\uc5d0 \uc788\uc2b5\ub2c8\ub2e4.' },
        { id: 'B', content: '\uc544\uce68\uc5d0 \uc77c\uc5b4\ub098\uae30\uac00 \ud798\ub4ed\ub2c8\ub2e4.' },
        { id: 'C', content: '\uc6b4\ub3d9\uc744 \ud558\uba74 \uac74\uac15\uc5d0 \uc88b\uc2b5\ub2c8\ub2e4.' },
        { id: 'D', content: '\uacf5\uc6d0\uc5d0\uc11c \uce5c\uad6c\ub97c \ub9cc\ub0a9\ub2c8\ub2e4.' },
      ],
      explanation: 'N\u1ed9i dung ch\xednh: t\u1eadp th\u1ec3 d\u1ee5c t\u1ed1t cho s\u1ee9c kh\u1ecfe.',
    },
    {
      id: 'q-s01-005', questionNo: 5, type: 'blank',
      passage: '\uc624\ub298\uc740 \ub0a0\uc528\uac00 ( \u2460 ). \uadf8\ub798\uc11c \ubc16\uc5d0 \ub098\uac00\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \uc9d1\uc5d0\uc11c \ucc45\uc744 \uc77d\uc5c8\uc2b5\ub2c8\ub2e4.',
      prompt: '( \u2460 )\uc5d0 \uc54c\ub9de\uc740 \uac83\uc744 \uace0\ub974\uc2ed\uc2dc\uc624.',
      answer: 'B', score: 10,
      choices: [
        { id: 'A', content: '\uc88b\uc558\uc2b5\ub2c8\ub2e4' },
        { id: 'B', content: '\ub098\ube60\uc2b5\ub2c8\ub2e4' },
        { id: 'C', content: '\ub9d1\uc558\uc2b5\ub2c8\ub2e4' },
        { id: 'D', content: '\ub530\ub73b\ud588\uc2b5\ub2c8\ub2e4' },
      ],
      explanation: 'V\xec th\u1eddi ti\u1ebft x\u1ea5u n\xean kh\xf4ng ra ngo\xe0i.',
    },
  ],
};

export const exams: Exam[] = [TOPIK_I_READING_SAMPLE];
export const ALL_EXAMS = exams;
