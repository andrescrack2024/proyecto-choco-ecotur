import urllib.request
import json
import urllib.parse

def test_admin_flow():
    # 1. Login
    login_url = "http://localhost:8000/api/users/login"
    login_data = json.dumps({"email": "admin@ecotur.com", "password": "admin123"}).encode('utf-8')
    req = urllib.request.Request(
        login_url,
        data=login_data,
        headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req) as response:
            body = response.read().decode('utf-8')
            res_data = json.loads(body)
            token = res_data.get("token")
            print("✓ Login successful!")
            print(f"Token: {token[:30]}...")
    except Exception as e:
        print(f"✗ Login failed: {e}")
        return

    # 2. Get Users
    def call_api(name, path):
        url = f"http://localhost:8000/api{path}"
        print(f"Calling: {url}")
        req = urllib.request.Request(
            url,
            headers={"Authorization": f"Bearer {token}"}
        )
        try:
            with urllib.request.urlopen(req) as response:
                status = response.status
                body = response.read().decode('utf-8')
                data = json.loads(body)
                print(f"✓ {name} returned 200. Count: {len(data) if isinstance(data, list) else 'Not a list'}")
        except Exception as e:
            print(f"✗ {name} failed: {e}")

    call_api("Users List", "/users/")
    call_api("Pending Operators", "/users/pending-operators/")
    call_api("Reservations List", "/reservations")

test_admin_flow()
