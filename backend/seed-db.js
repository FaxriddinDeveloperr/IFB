const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ibratf', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Import schemas
const { User, UserSchema } = require('./dist/schemas/user.schema');
const { Lead, LeadSchema } = require('./dist/schemas/lead.schema');
const { Campaign, CampaignSchema } = require('./dist/schemas/campaign.schema');
const { Seller, SellerSchema } = require('./dist/schemas/seller.schema');

// Create models
const UserModel = mongoose.model('User', UserSchema);
const LeadModel = mongoose.model('Lead', LeadSchema);
const CampaignModel = mongoose.model('Campaign', CampaignSchema);
const SellerModel = mongoose.model('Seller', SellerSchema);

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await UserModel.deleteMany({});
    await LeadModel.deleteMany({});
    await CampaignModel.deleteMany({});
    await SellerModel.deleteMany({});

    // Create sample users
    const adminPassword = await bcrypt.hash('admin123', 10);
    const sellerPassword = await bcrypt.hash('seller123', 10);

    const adminUser = await UserModel.create({
      email: 'faxriddin@ibratf.com',
      passwordHash: adminPassword,
      role: 'admin'
    });

    const sellerUser = await UserModel.create({
      email: 'seller@example.com',
      passwordHash: sellerPassword,
      role: 'seller'
    });

    console.log('✅ Users created');

    // Create sample campaign
    const campaign = await CampaignModel.create({
      name: 'Demo Campaign 2024',
      status: 'idle',
      concurrency: 3
    });

    console.log('✅ Campaign created');

    // Create sample leads
    const sampleLeads = [
      '+998901234567',
      '+998901234568',
      '+998901234569',
      '+998901234570',
      '+998901234571'
    ];

    const leads = await LeadModel.insertMany(
      sampleLeads.map(phone => ({
        phone,
        status: 'new',
        campaignId: campaign._id
      }))
    );

    console.log('✅ Leads created');

    // Create seller profile
    await SellerModel.create({
      userId: sellerUser._id,
      phone: '+998901234567',
      availability: 'available'
    });

    console.log('✅ Seller profile created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Sample Data:');
    console.log(`  👑 Admin: faxriddin@ibratf.com / admin123`);
    console.log(`  👤 Seller: seller@example.com / seller123`);
    console.log(`  📞 Campaign: ${campaign.name} (${campaign._id})`);
    console.log(`  📱 Leads: ${leads.length} phone numbers`);
    console.log(`  🎯 Seller Phone: +998901234567`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database connection closed');
  }
}

// Run seeder
seedDatabase();
