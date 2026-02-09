// ============================================================================
// PLACEHOLDER LESSON AND TOPIC DATA FOR SCHOOL BOOKS
// ============================================================================
// 
// TO EDIT LESSON NAMES AND TOPICS:
// 1. Find the book ID you want to edit (e.g., 'tn-6-history')
// 2. Update the lesson titles in the lessons array
// 3. Update the topic titles and content in the topics array
// 4. Save the file
//
// Example structure:
// 'book-id': [
//   {
//     id: 'lesson-1',
//     title: 'YOUR LESSON NAME HERE',  <-- Edit this
//     topics: [
//       {
//         title: 'YOUR TOPIC NAME HERE',  <-- Edit this
//         content: 'YOUR TOPIC CONTENT HERE...'  <-- Edit this
//       }
//     ]
//   }
// ]
// ============================================================================

export interface Topic {
  title: string;
  content: string;
}

export interface Lesson {
  id: string;
  title: string;
  topics: Topic[];
}

export const schoolBookLessons: Record<string, Lesson[]> = {
  'tn-6-history': [
    {
      id: 'lesson-1',
      title: 'Ancient Civilizations',
      topics: [
        {
          title: 'Introduction to Ancient Civilizations',
          content: `Ancient civilizations were the first complex societies that developed in various parts of the world. These civilizations laid the foundation for modern human society through their innovations in agriculture, writing, governance, and culture.

Key characteristics of ancient civilizations include:
• Development of cities and urban planning
• Organized government and legal systems
• Written language and record-keeping
• Advanced agricultural techniques
• Trade networks and economic systems
• Religious and cultural institutions

The study of ancient civilizations helps us understand how human societies evolved and how early innovations continue to influence our world today.`,
        },
        {
          title: 'The Indus Valley Civilization',
          content: `The Indus Valley Civilization, also known as the Harappan Civilization, flourished around 2500-1900 BCE in the northwestern regions of South Asia. It was one of the world's earliest urban civilizations.

Major features:
• Well-planned cities with grid patterns (Harappa, Mohenjo-daro)
• Advanced drainage and sanitation systems
• Standardized weights and measures
• Trade with Mesopotamia and other regions
• Undeciphered script on seals
• Agricultural economy based on wheat and barley

The civilization's decline remains a mystery, with theories including climate change, river course changes, and possible invasions.`,
        },
        {
          title: 'Daily Life in Ancient Times',
          content: `Daily life in ancient civilizations varied by region and social class, but common patterns emerged across different societies.

Social Structure:
• Rulers and priests at the top
• Merchants and artisans in the middle
• Farmers and laborers forming the majority
• Slaves in some societies

Daily Activities:
• Agriculture was the primary occupation
• Craft production (pottery, metalwork, textiles)
• Trade and commerce in marketplaces
• Religious ceremonies and festivals
• Education for privileged classes

Understanding daily life helps us appreciate how ancient peoples lived, worked, and contributed to their civilizations.`,
        },
      ],
    },
    {
      id: 'lesson-2',
      title: 'Medieval India',
      topics: [
        {
          title: 'The Delhi Sultanate',
          content: `The Delhi Sultanate (1206-1526 CE) was a series of five successive dynasties that ruled over large parts of the Indian subcontinent. This period marked significant political, cultural, and architectural developments.

The Five Dynasties:
1. Mamluk Dynasty (1206-1290)
2. Khalji Dynasty (1290-1320)
3. Tughlaq Dynasty (1320-1414)
4. Sayyid Dynasty (1414-1451)
5. Lodi Dynasty (1451-1526)

Key Contributions:
• Introduction of new administrative systems
• Development of Indo-Islamic architecture
• Promotion of Persian language and culture
• Expansion of trade networks
• Military innovations

The Delhi Sultanate played a crucial role in shaping medieval Indian history and culture.`,
        },
        {
          title: 'Art and Architecture',
          content: `Medieval India witnessed a remarkable fusion of Indian and Islamic artistic traditions, creating unique architectural styles and artistic expressions.

Architectural Achievements:
• Qutub Minar - tallest brick minaret in the world
• Alai Darwaza - exemplary Indo-Islamic architecture
• Tomb of Iltutmish - intricate stone carvings
• Fortifications and palaces

Artistic Developments:
• Miniature painting traditions
• Calligraphy and manuscript illumination
• Textile arts and carpet weaving
• Metalwork and jewelry

The synthesis of different cultural traditions created a rich artistic heritage that continues to inspire artists today.`,
        },
      ],
    },
    {
      id: 'lesson-3',
      title: 'Colonial Period',
      topics: [
        {
          title: 'Arrival of European Powers',
          content: `The arrival of European trading companies in India during the 16th and 17th centuries marked the beginning of a transformative period in Indian history.

Major European Powers:
• Portuguese (arrived 1498) - established trading posts in Goa
• Dutch (arrived 1605) - focused on spice trade
• British (arrived 1608) - East India Company
• French (arrived 1668) - competed with British

Initial Objectives:
• Establish trading posts for spices and textiles
• Secure monopolies on valuable commodities
• Build alliances with local rulers
• Compete with rival European powers

What began as commercial ventures eventually led to political control and colonization.`,
        },
        {
          title: 'Impact of Colonial Rule',
          content: `British colonial rule had profound and lasting impacts on Indian society, economy, and politics.

Economic Impact:
• Deindustrialization of traditional crafts
• Introduction of cash crops
• Development of railways and infrastructure
• Drain of wealth to Britain
• Creation of new economic systems

Social Impact:
• Introduction of Western education
• Social reform movements
• Changes in land ownership patterns
• Urbanization and migration
• Cultural exchanges and conflicts

Political Impact:
• Centralized administrative systems
• Introduction of modern legal frameworks
• Rise of nationalist movements
• Development of political consciousness

Understanding this period is crucial for comprehending modern India's challenges and achievements.`,
        },
      ],
    },
  ],
  'tn-6-geography': [
    {
      id: 'lesson-1',
      title: 'Earth and Its Features',
      topics: [
        {
          title: 'Structure of the Earth',
          content: `The Earth is composed of several distinct layers, each with unique properties and characteristics.

Major Layers:
• Crust - the outermost solid layer (5-70 km thick)
• Mantle - semi-solid layer beneath the crust (2,900 km thick)
• Outer Core - liquid layer of iron and nickel
• Inner Core - solid sphere of iron and nickel

Key Concepts:
• Continental crust is thicker but less dense than oceanic crust
• The mantle's convection currents drive plate tectonics
• The core generates Earth's magnetic field
• Temperature and pressure increase with depth

Understanding Earth's structure helps explain geological phenomena like earthquakes, volcanoes, and mountain formation.`,
        },
        {
          title: 'Landforms and Their Formation',
          content: `Landforms are natural features of the Earth's surface created by various geological processes over millions of years.

Major Landforms:
• Mountains - formed by tectonic plate collision
• Plateaus - elevated flat areas
• Plains - low-lying flat regions
• Valleys - low areas between hills or mountains
• Deserts - arid regions with minimal rainfall

Formation Processes:
• Tectonic activity (folding, faulting)
• Erosion by water, wind, and ice
• Volcanic activity
• Weathering and deposition

Each landform type supports different ecosystems and human activities.`,
        },
      ],
    },
    {
      id: 'lesson-2',
      title: 'Climate and Weather',
      topics: [
        {
          title: 'Understanding Climate Zones',
          content: `Climate zones are regions of the Earth with similar weather patterns and temperatures throughout the year.

Major Climate Zones:
• Tropical - hot and humid year-round
• Temperate - moderate temperatures with distinct seasons
• Polar - extremely cold with ice and snow
• Arid - dry with minimal rainfall
• Mediterranean - hot dry summers, mild wet winters

Factors Affecting Climate:
• Latitude (distance from equator)
• Altitude (elevation above sea level)
• Distance from water bodies
• Ocean currents
• Wind patterns

Climate zones determine the types of plants, animals, and human activities possible in different regions.`,
        },
      ],
    },
  ],
  'tn-6-economics': [
    {
      id: 'lesson-1',
      title: 'Basic Economic Concepts',
      topics: [
        {
          title: 'Introduction to Economics',
          content: `Economics is the study of how people, businesses, and governments make choices about using limited resources to satisfy unlimited wants and needs.

Fundamental Questions:
• What to produce?
• How to produce?
• For whom to produce?

Key Concepts:
• Scarcity - limited resources vs. unlimited wants
• Choice - selecting among alternatives
• Opportunity cost - value of the next best alternative
• Resources - land, labor, capital, entrepreneurship

Understanding economics helps us make better decisions in our daily lives and understand how societies function.`,
        },
        {
          title: 'Needs and Wants',
          content: `Distinguishing between needs and wants is fundamental to understanding economic behavior and decision-making.

Needs:
• Essential for survival and well-being
• Examples: food, water, shelter, clothing, healthcare
• Must be satisfied for basic living
• Limited in scope

Wants:
• Desires that enhance quality of life
• Examples: entertainment, luxury items, travel
• Unlimited and constantly changing
• Vary by individual and culture

Economic Implications:
• Resources must be allocated efficiently
• Prioritization is necessary
• Trade-offs are inevitable
• Consumer choices reflect values and priorities

Learning to distinguish needs from wants helps in making wise financial decisions.`,
        },
      ],
    },
  ],
  'tn-6-general-science': [
    {
      id: 'lesson-1',
      title: 'Living and Non-Living Things',
      topics: [
        {
          title: 'Characteristics of Living Things',
          content: `Living things, or organisms, share several key characteristics that distinguish them from non-living things.

Seven Characteristics of Life:
1. Movement - ability to move or change position
2. Respiration - process of obtaining energy from food
3. Sensitivity - ability to respond to stimuli
4. Growth - increase in size and complexity
5. Reproduction - ability to produce offspring
6. Excretion - removal of waste products
7. Nutrition - obtaining and using food for energy

Examples of Living Things:
• Plants (trees, flowers, grass)
• Animals (mammals, birds, insects)
• Microorganisms (bacteria, fungi)

All living things require energy, water, and suitable environmental conditions to survive and thrive.`,
        },
        {
          title: 'Classification of Living Things',
          content: `Scientists classify living things into groups based on shared characteristics, making it easier to study and understand the diversity of life.

Five Kingdoms:
1. Monera - bacteria and blue-green algae
2. Protista - single-celled organisms with nucleus
3. Fungi - mushrooms, molds, yeasts
4. Plantae - all plants
5. Animalia - all animals

Classification Hierarchy:
• Kingdom (largest group)
• Phylum
• Class
• Order
• Family
• Genus
• Species (smallest group)

This system helps scientists organize and communicate about the millions of species on Earth.`,
        },
      ],
    },
  ],
  'tn-6-polity': [
    {
      id: 'lesson-1',
      title: 'Democracy and Government',
      topics: [
        {
          title: 'What is Democracy?',
          content: `Democracy is a form of government in which power is vested in the people, who exercise it directly or through elected representatives.

Key Principles:
• Rule by the people
• Free and fair elections
• Political equality
• Protection of individual rights
• Rule of law
• Accountability of government

Types of Democracy:
• Direct Democracy - citizens vote on all decisions
• Representative Democracy - citizens elect representatives
• Parliamentary Democracy - executive chosen from legislature
• Presidential Democracy - separate executive and legislature

India is the world's largest democracy, with a parliamentary system of government.`,
        },
        {
          title: 'Rights and Responsibilities',
          content: `In a democracy, citizens have both rights that protect their freedoms and responsibilities that ensure the system functions effectively.

Fundamental Rights (examples):
• Right to equality
• Right to freedom
• Right to education
• Right against exploitation
• Right to constitutional remedies

Citizen Responsibilities:
• Voting in elections
• Obeying laws
• Paying taxes
• Respecting others' rights
• Participating in community activities
• Staying informed about public issues

Rights and responsibilities are two sides of the same coin - both are essential for a healthy democracy.`,
        },
      ],
    },
  ],
  'tn-10-history': [
    {
      id: 'lesson-8',
      title: 'Nationalism: Gandhian Phase',
      topics: [
        {
          title: 'Introduction to Gandhian Phase',
          content: `This is a placeholder topic for Lesson 8. Load a PDF to see the actual lesson content extracted from your textbook.

The Gandhian Phase of Indian nationalism marked a transformative period in India's freedom struggle, characterized by non-violent resistance and mass participation.`,
        },
        {
          title: 'Key Concepts',
          content: `This placeholder will be replaced when you load the Lesson 8 PDF.

Key themes typically covered include Satyagraha, Non-Cooperation Movement, Civil Disobedience, and the role of Mahatma Gandhi in India's independence movement.`,
        },
      ],
    },
  ],
};
