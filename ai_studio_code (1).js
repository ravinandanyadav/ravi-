/**
 * Project Data & Logic for Ravinandan Yadav's Portfolio
 * Contains updated project details, structural analyses, and architectural intent.
 */

const projects = [
  {
    id: 'samarthya',
    title: 'Samarthya: The Empowerment',
    category: 'Social Infrastructure',
    year: '2023',
    description: 'A community-centric vocational training hub and social center designed for modularity and regional material authenticity.',
    image: 'https://cdn.corenexis.com/files/c/1286434720.png',
    images: [
      { url: 'https://cdn.corenexis.com/files/c/1286434720.png', label: 'Main Perspective' },
      { url: 'https://cdn.corenexis.com/files/c/3452174720.png', label: 'Ground Floor Plan' },
      { url: 'https://cdn.corenexis.com/files/c/3584994720.png', label: 'Elevation A' },
      { url: 'https://cdn.corenexis.com/files/c/8822684720.png', label: 'Elevation B' },
      { url: 'https://cdn.corenexis.com/files/c/6764516720.png', label: 'Section X-X' },
      { url: 'https://cdn.corenexis.com/files/c/7827964720.png', label: 'Section Y-Y' },
      { url: 'https://www.image2url.com/r2/default/images/1777449404027-f7a9be5c-fcce-448f-a1cf-92af4d49a726.png', label: 'Technical Section & Material Detail' }
    ],
    details: {
      concept: 'The "Centric Pulse" layout uses a series of modular blocks arranged around a communal workshop, facilitating a symbiotic relationship between production and pedagogy.',
      analysis: 'Technical analysis utilized exploded axonometric modeling and detailed sectional studies to visualize the transition from deep-set foundations to stabilized earth walls and timber secondary structures. The study focuses on thermal mass optimization and the structural integrity of the high-performance tensile roof, ensuring tectonic clarity for community-led construction workshops.',
      intent: 'To establish a prototypical social center that prioritizes local material loops and tectonic clarity. By providing rigorous digital-to-manual documentation, the project aims to scale sustainable building practices through community-led execution.'
    }
  },
  {
    id: 'residence-retreat',
    title: 'Residence Retreat Villa',
    category: 'Residential',
    year: '2023',
    description: 'A multi-generational retreat that harmonizes with a sloping forested site through fragmented volumes and light-touch foundations.',
    image: 'https://www.image2url.com/r2/default/images/1777267248927-321fb5ae-3e3e-4658-896c-91daf18dfe63.jpg',
    images: [
      { url: 'https://www.image2url.com/r2/default/images/1777267248927-321fb5ae-3e3e-4658-896c-91daf18dfe63.jpg', label: 'Main Perspective' },
      { url: 'https://www.image2url.com/r2/default/images/1777267535934-bfc15623-8a53-4a5f-99f9-7168a3ecc7e7.jpg', label: 'Site Plan & Landscape Integration' },
      { url: 'https://www.image2url.com/r2/default/images/1777449743643-12e9dd79-7d73-45d0-9ce1-302d0cb8f3c6.png', label: 'Technical Elevation & Spatial Diagram' }
    ],
    details: {
      concept: 'The "Threshold of Tranquility" concept focuses on blurring the lines between the built environment and the natural terrain through stratified cantilevered planes and rhythmic vertical elements that mirror the surrounding forest.',
      analysis: 'Technical analysis prioritized the management of complex site topography, utilizing a series of "floating" foundation piers to minimize soil disturbance. The new spatial diagram illustrates the transition from public zones to private sanctuaries, while technical elevations highlight the precise modulation of the rhythmic timber facade to optimize privacy and natural ventilation.',
      intent: 'To redefine luxury through sensory immersion. The project utilizes a bioclimatic design approach that prioritizes local material sourcing—specifically honed limestone and recycled timber—creating a dwelling that functions as a rhythmic extension of the topography, as evidenced by the rigorous spatial and technical documentation.'
    }
  },
  {
    id: 'feather-habitat',
    title: 'Feather Form Habitat',
    category: 'Biomimetic Research',
    year: '2024',
    description: 'A biomimetic residential concept that explores the structural intelligence of avian feathers to create ultra-lightweight, adaptable living modules.',
    image: 'https://www.image2url.com/r2/default/images/1776622746802-b4cbbb08-399f-4273-a147-9fbe26a54114.png',
    images: [
      { url: 'https://www.image2url.com/r2/default/images/1776622746802-b4cbbb08-399f-4273-a147-9fbe26a54114.png', label: 'Main Architectural Perspective' },
      { url: 'https://www.image2url.com/r2/default/images/1776623395578-76227424-c2cd-4995-9e02-e0e936c2742f.png', label: 'Modular Form & Tectonic Logic' },
      { url: 'https://www.image2url.com/r2/default/images/1777448552551-6416a539-09d3-4217-9c4a-ecc2c59c4372.png', label: 'Structural Vane & Barb Logic Study' }
    ],
    details: {
      concept: 'The design replicates the calamus and rachis structure of a feather, utilizing a central spine and branching "barbs" to create a self-supporting, aerodynamic shell.',
      analysis: 'By analyzing the vane-to-stem ratio in different bird species, the module distribution was optimized for maximum strength-to-weight performance. Technical analysis focused on the interlocking mechanism of the secondary "barb" components, which allow the structure to remain flexible under dynamic loads while maintaining overall integrity.',
      intent: 'To design a habitat that functions as a responsive "skin" rather than a rigid boundary. The project utilizes a modular geometry that can adapt its porosity based on solar orientation and wind patterns, creating a breathable, low-impact dwelling that embodies structural intelligence.'
    }
  },
  {
    id: 'yoyogi-gym',
    title: 'Yoyogi National Gymnasium',
    category: 'Studio Projects',
    year: '2022',
    description: 'A comprehensive analytical study and tectonic model of Kenzo Tange’s masterpiece, focusing on the revolutionary suspension roof system.',
    image: 'https://www.image2url.com/r2/default/images/1777268523793-7c05e039-cd20-449f-aebf-722d0128e376.jpeg',
    images: [
      { url: 'https://www.image2url.com/r2/default/images/1777268523793-7c05e039-cd20-449f-aebf-722d0128e376.jpeg', label: 'Tectonic Study & Sectional Analysis' }
    ],
    details: {
      concept: 'An exploration of the suspension structure where two primary cables support the sweeping roof shell, creating an interior space devoid of columns.',
      analysis: 'The model breaks down the forces of tension and compression, illustrating how the heavy concrete columns act as anchors for the suspension system.',
      intent: 'To deeply understand the intersection of engineering and sculptural form in 20th-century brutalism.'
    }
  },
  {
    id: 'leafwave-pavilion',
    title: 'Leafwave Pavilion',
    category: 'Conceptual Design',
    year: '2024',
    description: 'A biomimetic sanctuary that translates the mathematical elegance of leaf venation into a lightweight, rhythmic architectural canopy.',
    image: 'https://www.image2url.com/r2/default/images/1777268165620-94524e55-8904-46d1-8259-cd0779783f29.png',
    images: [
      { url: 'https://www.image2url.com/r2/default/images/1777268165620-94524e55-8904-46d1-8259-cd0779783f29.png', label: 'Main Architectural Elevation' },
      { url: 'https://www.image2url.com/r2/default/images/1776623842972-e135fe51-7274-4d85-89d4-8dc73e14d9ba.png', label: 'Plan & Form Study' },
      { url: 'https://www.image2url.com/r2/default/images/1776624445597-e8e1ad1a-f0e2-4e83-9440-73c8be9e79f9.png', label: 'Sectional Analysis' },
      { url: 'https://www.image2url.com/r2/default/images/1776625179233-2e6c2372-f1c6-44b6-928f-0ad36685499f.jpeg', label: 'Materiality & Construction Detail' }
    ],
    details: {
      concept: 'The "Leafwave" concept utilizes Voronoi-based structural ribbing, mimicking the distribution of mechanical stress found in natural leaf structures.',
      analysis: 'The ribbing density increases at primary force junctions, allowing for a 20% reduction in material usage compared to standard grid systems.',
      intent: 'To create a poetic, low-carbon public square that provides natural cooling through structural shade and evaporative surfaces.'
    }
  }
];

// Navigation & State Logic
let currentFilter = 'all';
let selectedProjectId = null;

/**
 * Filter projects by category
 * @param {string} category 
 */
function setFilter(category) {
  currentFilter = category;
  return projects.filter(p => category === 'all' || p.category === category);
}

/**
 * Select a specific project for detail view
 * @param {string} id 
 */
function getProjectById(id) {
  selectedProjectId = id;
  return projects.find(p => p.id === id);
}

/**
 * Handle form submission for contact
 * @param {Object} data 
 */
function submitContactRequest(data) {
  console.log('Sending message:', data);
  // Implementation for reaching out to yadavravi64820@gmail.com
  return { success: true, message: 'Message sent to Ravinandan Yadav.' };
}

export { 
  projects, 
  setFilter, 
  getProjectById, 
  submitContactRequest 
};