/**
 * Database Initialization Script
 * Run this once to populate sample treatments
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Treatment = require('./models/Treatment');

const sampleTreatments = [
  {
    name: 'Swedish Massage',
    description: 'Full body relaxing massage using traditional Swedish techniques',
    duration: 60,
    price: 450,
    details: ['Swedish massage technique', 'Aromatherapy oils', 'Full body coverage', 'Relaxation focus']
  },
  {
    name: 'Hot Stone Therapy',
    description: 'Therapeutic massage using heated stones for deep tissue relief',
    duration: 60,
    price: 500,
    details: ['Hot stone massage', 'Deep tissue work', 'Muscle tension relief', 'Chakra alignment']
  },
  {
    name: 'Facial Treatment',
    description: 'Rejuvenating facial with premium skincare products',
    duration: 45,
    price: 350,
    details: ['Facial cleanse', 'Exfoliation', 'Nourishing mask', 'Moisturizer application']
  },
  {
    name: 'Deep Tissue Massage',
    description: 'Intensive massage targeting deep muscle tension and knots',
    duration: 60,
    price: 500,
    details: ['Deep pressure techniques', 'Targeted muscle release', 'Pain relief', 'Post-treatment advice']
  },
  {
    name: 'Aromatherapy Treatment',
    description: 'Healing treatment combining massage with essential oils',
    duration: 50,
    price: 400,
    details: ['Essential oil selection', 'Aromatherapy massage', 'Stress relief', 'Holistic healing']
  },
  {
    name: 'Foot Reflexology',
    description: 'Therapeutic foot treatment based on reflex points',
    duration: 45,
    price: 300,
    details: ['Foot reflexology', 'Pressure point therapy', 'Circulation improvement', 'Relaxation']
  }
];

async function initializeDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/av-spa-booking');
    
    console.log('Connected to MongoDB');
    
    // Check if treatments already exist
    const count = await Treatment.countDocuments();
    if (count > 0) {
      console.log(`Database already has ${count} treatments. Skipping initialization.`);
      console.log('\nTo reset, delete the treatments collection and run this script again.');
      process.exit(0);
    }
    
    console.log('Adding sample treatments...');
    await Treatment.insertMany(sampleTreatments);
    
    console.log('✓ Successfully added ' + sampleTreatments.length + ' treatments');
    console.log('\nTreatments added:');
    sampleTreatments.forEach(t => {
      console.log(`  - ${t.name} (${t.duration}min, R${t.price})`);
    });
    
    process.exit(0);
  } catch (err) {
    console.error('Error initializing database:', err.message);
    process.exit(1);
  }
}

initializeDatabase();
