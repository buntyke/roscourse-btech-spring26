// Course facts, people and links. Edit this file to update the site.

export const course = {
  code: '25PC1RA203',
  title: 'Robot Operating System',
  programme: 'B.Tech, IV Semester',
  scheme: 'L = 2, T/P = 0, Credits = 2',
  evaluation: 'SE 30, CA 5, ELA 5, SEE 60 (total 100)',
  distro: 'ROS 2 Jazzy',
  os: 'Ubuntu 24.04',
  institute: 'VNR Vignana Jyothi Institute of Engineering & Technology',
  year: 'AY 2026'
};

export const objectives = [
  'To understand the distributed computational graph architecture of the Robot Operating System (ROS and ROS 2).',
  'To master the various inter-process communication mechanisms (Topics, Services, Actions) provided by ROS.',
  'To utilize ROS tools for debugging, visualization (RViz), and data recording (Rosbag).',
  'To learn to model robot geometry and physical properties using the Unified Robot Description Format (URDF).',
  'To implement system integration by composing complex robotic applications using launch files and parameter servers.'
];

export const outcomes = [
  { id: 'CO-1', text: 'Explain the role of the ROS Master, Nodes, and the file system structure in a robotic software stack' },
  { id: 'CO-2', text: 'Develop modular software nodes that communicate using asynchronous topics and synchronous services' },
  { id: 'CO-3', text: 'Analyze the suitability of Action Lib for long-running robotic tasks compared to Services' },
  { id: 'CO-4', text: 'Construct a functional robot model (URDF) and visualize its coordinate frames using the TF library' },
  { id: 'CO-5', text: 'Utilize standard ROS tools (rviz, rqt, rosbag) to debug and validate the behavior of a robotic system' }
];

export const books = [
  {
    role: 'Textbook',
    title: 'ROS 2 from Scratch',
    detail: 'Edouard Renard. Packt Publishing, 2024.',
    url: 'https://www.packtpub.com/en-kr/product/ros-2-from-scratch-9781835881415',
    code: 'https://github.com/PacktPublishing/ROS-2-from-Scratch'
  },
  {
    role: 'Reference',
    title: 'Mastering ROS 2 for Robotics Programming, 4th Edition',
    detail: 'Lentin Joseph and Jonathan Cacace. Packt Publishing, 2025.',
    url: 'https://www.packtpub.com/en-US/product/mastering-ros-2-for-robotics-programming-9781836209003',
    code: 'https://github.com/PacktPublishing/Mastering-ROS-2-for-Robotics-Programming'
  },
  {
    role: 'Online reference',
    title: 'ROS 2 Documentation (Jazzy)',
    detail: 'Open Robotics. Nav2 documentation is at docs.nav2.org.',
    url: 'https://docs.ros.org/en/jazzy/'
  }
];

// Course faculty, in the order given by the course coordinator.
// Details are taken from each person's public VNR VJIET profile page.
export const faculty = [
  {
    name: 'N. Jaya Sri',
    role: 'Assistant Professor',
    areas: 'Autonomous mobile robots, robotics, artificial intelligence',
    photo: 'faculty/n-jaya-sri.jpg',
    url: 'https://www.vnrvjiet.ac.in/departments/cse-aiml/faculty/n-jaya-sri'
  },
  {
    name: 'Dr. Harshvardhan Uppaluru',
    role: 'Assistant Professor',
    areas: 'Multi-agent systems, neuromorphic computing, control systems',
    photo: 'faculty/dr-harshvardhan-uppaluru.jpg',
    url: 'https://www.vnrvjiet.ac.in/departments/cse-aiml/faculty/dr-harshvardhan-uppaluru'
  },
  {
    name: 'Dr. Koganti Nishanth',
    role: 'Professor of Practice',
    areas: 'Reinforcement learning, robotics, computer vision',
    photo: 'faculty/dr-koganti-nishanth.jpg',
    url: 'https://www.vnrvjiet.ac.in/departments/cse-aiml/faculty/dr-koganti-nishanth'
  }
];

export const resources = [
  {
    group: 'ROS 2 (the focus of the course)',
    items: [
      { text: 'ROS 2 Jazzy documentation', url: 'https://docs.ros.org/en/jazzy/', note: 'Tutorials, concepts and how-to guides for the distribution we use.' },
      { text: 'Gazebo Harmonic documentation', url: 'https://gazebosim.org/docs/harmonic/', note: 'The simulator used in Unit V.' },
      { text: 'rosbag2 on GitHub', url: 'https://github.com/ros2/rosbag2', note: 'Recording and playback of topics.' }
    ]
  },
  {
    group: 'ROS 1 (background, covered in the notes)',
    items: [
      { text: 'ROS 1 wiki', url: 'https://wiki.ros.org/', note: 'Pages for the Master, Parameter Server, catkin, actionlib and more. Each lecture links the pages it needs.' }
    ]
  },
  {
    group: 'Setting up',
    items: [
      { text: 'Ubuntu 24.04 LTS', url: 'https://ubuntu.com/download/desktop', note: 'ROS 2 Jazzy runs on Ubuntu 24.04. Use dual boot or a virtual machine.' }
    ]
  }
];

// Notes are published per unit. Add an entry once the PDF is in static/notes/.
// Example: 'Unit I': { file: 'notes/unit-1.pdf' }
export const notes = {};

// Assignments: add objects such as
// { title: 'Assignment 1', unit: 'Unit I', due: '2026-01-20', file: 'assignments/a1.pdf', description: 'Short text' }
export const assignments = [];
