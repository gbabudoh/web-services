# Demo Client Credentials

## ✅ Demo Client Successfully Created in MongoDB!

### Login Credentials:
- **Email**: `demo@client.com`
- **Password**: `demo123`
- **Role**: Client

### Client Details:
- **Business Name**: Demo Business Ltd
- **Contact Person**: John Demo
- **Phone**: +44 20 1234 5678
- **Website**: https://demobusiness.com
- **Status**: Active
- **Subscription Status**: Active

### Subscription:
- **Initial Fee**: £300 (Paid)
- **Monthly Fee**: £35
- **CRM Enabled**: Yes (+£50/month)

### Project Details:
- **Domain**: demobusiness.com
- **Pages**: 5
- **Features**: Contact Form, Blog, SEO Optimization, Analytics
- **Launch Date**: January 15, 2024

## How to Login:

1. Go to: http://localhost:3000/login
2. Enter email: `demo@client.com`
3. Enter password: `demo123`
4. Click "Sign In"
5. You'll be redirected to the client portal!

## Database Verification:

You can verify the data in MongoDB:
```bash
mongosh "mongodb://localhost:27017/web-services"

# Check clients
db.clients.find({email: 'demo@client.com'}).pretty()

# Check users
db.users.find({email: 'demo@client.com'}).pretty()
```

## Admin Credentials (Already Exists):
- **Email**: `admin@example.com`
- **Password**: (You set this during admin setup)
- **Role**: Admin
