# MongoDB Setup Guide

## Check if MongoDB is Running

### Windows:
1. Open Services (Win + R, type `services.msc`)
2. Look for "MongoDB Server" service
3. If not running, right-click and select "Start"

OR use Command Prompt:
```bash
net start MongoDB
```

### Check MongoDB Connection:
```bash
mongosh mongodb://localhost:27017/web-services
```

## Create Demo Client

1. Make sure MongoDB is running
2. Visit: http://localhost:3000/seed-demo
3. Click "Check Database Connection" to verify MongoDB is connected
4. Click "Create Demo Client" to create the dummy account
5. Use these credentials to login:
   - Email: demo@client.com
   - Password: demo123

## Verify in MongoDB

Connect to MongoDB and check:
```bash
mongosh mongodb://localhost:27017/web-services

# In MongoDB shell:
db.clients.find()
db.users.find()
```

## Troubleshooting

If you get connection errors:
1. Make sure MongoDB is installed
2. Make sure MongoDB service is running
3. Check the connection string in `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017/web-services
   ```
4. Try restarting the Next.js dev server

## Alternative: Use MongoDB Atlas (Cloud)

If you prefer cloud MongoDB:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `.env.local`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/web-services
   ```
