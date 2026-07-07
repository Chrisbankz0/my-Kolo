# MyKolo - Digital Cooperative Savings Platform
### Nomba x DevCareer Hackathon 2026 | Team Silicon Naija

---

## Setup Instructions

### Prerequisites
- Java 17+
- Maven 3.8+
- PostgreSQL (local or Neon)
- IntelliJ IDEA (recommended)

### Step 1: Create the Database
```sql
CREATE DATABASE mykolo_db;
```

### Step 2: Update application.properties
Edit `src/main/resources/application.properties`:
- Set your PostgreSQL credentials
- Set your Nomba TEST Client ID and Private Key (already pre-filled with sandbox credentials)
- Change `jwt.secret` to any long random string

### Step 3: Run the App
```bash
mvn spring-boot:run
```
App starts on `http://localhost:8080`

### Step 4: Expose Webhook with ngrok
```bash
ngrok http 8080
```
Your webhook URL = `https://YOUR-NGROK-URL.ngrok-free.app/api/webhooks/nomba`
Send this URL to Nomba.

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login, get JWT token |

### Groups
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/groups` | Create a savings group |
| GET | `/api/groups/{groupId}` | Get group details |
| GET | `/api/groups/my-groups` | Get admin's groups |

### Members
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/groups/{groupId}/members` | Add member (auto-creates VA) |
| GET | `/api/groups/{groupId}/members` | List all members |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/groups/{groupId}/transactions` | Group payment history |
| GET | `/api/members/{memberId}/transactions` | Member payment history |

### Webhooks
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/webhooks/nomba` | Nomba posts here on payment |

---

## Payment Flow (How it works end to end)

```
1. Admin creates group (₦5,000/month)
2. Admin adds members → each gets a Nomba Virtual Account
3. Member sends ₦5,000 to their virtual account number
4. Nomba detects payment → POSTs to /api/webhooks/nomba
5. WebhookService:
   - Finds which member owns that account number
   - Compares amount received vs expected
   - Marks PAID / PARTIAL / OVERPAYMENT
   - Updates member balance + group total
6. Frontend shows updated dashboard in real time
```

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `WebhookService.java` | Core reconciliation logic |
| `NombaApiClient.java` | Talks to Nomba API |
| `WebhookController.java` | Receives Nomba webhook events |
| `SecurityConfig.java` | JWT auth setup |
| `application.properties` | All credentials and config |
