// MongoDB initialization script for IBRATF
db = db.getSiblingDB('ibratf');

// Create collections
db.createCollection('users');
db.createCollection('leads');
db.createCollection('sellers');
db.createCollection('calllogs');
db.createCollection('campaigns');

// Create indexes
db.users.createIndex({ "email": 1 }, { unique: true });
db.leads.createIndex({ "phone": 1 });
db.leads.createIndex({ "campaignId": 1, "phone": 1 }, { unique: true, sparse: true });
db.sellers.createIndex({ "userId": 1 });
db.calllogs.createIndex({ "leadId": 1 });
db.calllogs.createIndex({ "sellerId": 1 });

print('IBRATF database initialized successfully!');
