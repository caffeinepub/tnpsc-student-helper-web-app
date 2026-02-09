interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export const quizData: Record<string, QuizQuestion[]> = {
  History: [
    {
      question: 'Who was the founder of the Pallava dynasty?',
      options: ['Simhavishnu', 'Mahendravarman I', 'Narasimhavarman I', 'Nandivarman'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Chola king who conquered Sri Lanka was:',
      options: ['Rajaraja Chola I', 'Rajendra Chola I', 'Kulottunga Chola I', 'Parantaka Chola I'],
      correctAnswerIndex: 1,
    },
    {
      question: 'Which social reformer founded the Self-Respect Movement?',
      options: ['Periyar E.V. Ramasamy', 'C.N. Annadurai', 'K. Kamaraj', 'Rajaji'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Battle of Talikota was fought in which year?',
      options: ['1565', '1526', '1556', '1600'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Who was known as the "Father of Tamil Renaissance"?',
      options: ['Bharathiar', 'Bharathidasan', 'Subramania Bharati', 'Mahakavi Bharathi'],
      correctAnswerIndex: 2,
    },
  ],
  Geography: [
    {
      question: 'Which is the longest river in Tamil Nadu?',
      options: ['Kaveri', 'Vaigai', 'Tamiraparani', 'Palar'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The highest peak in Tamil Nadu is:',
      options: ['Doddabetta', 'Anaimudi', 'Kodaikanal', 'Agasthyamalai'],
      correctAnswerIndex: 1,
    },
    {
      question: 'Which district has the longest coastline in Tamil Nadu?',
      options: ['Ramanathapuram', 'Kanyakumari', 'Nagapattinam', 'Thanjavur'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Nilgiri Biosphere Reserve is located in:',
      options: ['Western Ghats', 'Eastern Ghats', 'Deccan Plateau', 'Coastal Plains'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which dam is built across the Kaveri river?',
      options: ['Mettur Dam', 'Vaigai Dam', 'Papanasam Dam', 'Amaravathi Dam'],
      correctAnswerIndex: 0,
    },
  ],
  Economics: [
    {
      question: 'What is the primary sector of Tamil Nadu economy?',
      options: ['Agriculture', 'Manufacturing', 'Services', 'Mining'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which city is known as the "Detroit of India"?',
      options: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Green Revolution in India started in which decade?',
      options: ['1960s', '1950s', '1970s', '1980s'],
      correctAnswerIndex: 0,
    },
    {
      question: 'What does GDP stand for?',
      options: [
        'Gross Domestic Product',
        'General Development Plan',
        'Global Distribution Process',
        'Government Development Program',
      ],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which is the largest public sector bank in India?',
      options: ['State Bank of India', 'Punjab National Bank', 'Bank of Baroda', 'Canara Bank'],
      correctAnswerIndex: 0,
    },
  ],
  Science: [
    {
      question: 'What is the chemical formula for water?',
      options: ['H2O', 'CO2', 'O2', 'H2O2'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which planet is known as the Red Planet?',
      options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
      correctAnswerIndex: 0,
    },
    {
      question: 'What is the speed of light in vacuum?',
      options: ['3 × 10^8 m/s', '3 × 10^6 m/s', '3 × 10^10 m/s', '3 × 10^5 m/s'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which gas is most abundant in Earth\'s atmosphere?',
      options: ['Nitrogen', 'Oxygen', 'Carbon Dioxide', 'Argon'],
      correctAnswerIndex: 0,
    },
    {
      question: 'What is the powerhouse of the cell?',
      options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplast'],
      correctAnswerIndex: 0,
    },
  ],
  Polity: [
    {
      question: 'How many fundamental rights are there in the Indian Constitution?',
      options: ['6', '7', '8', '9'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Who is the constitutional head of the Indian state?',
      options: ['President', 'Prime Minister', 'Chief Justice', 'Governor'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Indian Constitution was adopted on:',
      options: ['26 November 1949', '26 January 1950', '15 August 1947', '26 January 1949'],
      correctAnswerIndex: 0,
    },
    {
      question: 'How many schedules are there in the Indian Constitution?',
      options: ['12', '10', '11', '13'],
      correctAnswerIndex: 0,
    },
    {
      question: 'The Panchayati Raj system was introduced by which constitutional amendment?',
      options: ['73rd Amendment', '74th Amendment', '42nd Amendment', '44th Amendment'],
      correctAnswerIndex: 0,
    },
  ],
  'Current Affairs': [
    {
      question: 'Who is the current Chief Minister of Tamil Nadu (as of 2026)?',
      options: ['M.K. Stalin', 'Edappadi K. Palaniswami', 'O. Panneerselvam', 'M. Karunanidhi'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which Indian city hosted the G20 Summit in 2023?',
      options: ['New Delhi', 'Mumbai', 'Bangalore', 'Chennai'],
      correctAnswerIndex: 0,
    },
    {
      question: 'What is the name of India\'s lunar mission that landed on the Moon in 2023?',
      options: ['Chandrayaan-3', 'Chandrayaan-2', 'Mangalyaan', 'Gaganyaan'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Which country hosted the 2024 Summer Olympics?',
      options: ['France', 'Japan', 'USA', 'China'],
      correctAnswerIndex: 0,
    },
    {
      question: 'Who won the Nobel Peace Prize in 2023?',
      options: ['Narges Mohammadi', 'Malala Yousafzai', 'Greta Thunberg', 'Abiy Ahmed'],
      correctAnswerIndex: 0,
    },
  ],
};
