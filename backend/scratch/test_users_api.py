import urllib.request
import json
import sys

def test_url(url):
    print(f"Testing URL: {url}")
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req) as response:
            status = response.status
            body = response.read().decode('utf-8')
            print(f"Status: {status}")
            print(f"Body: {body[:500]}")
            try:
                data = json.loads(body)
                print(f"Parsed JSON type: {type(data)}")
                if isinstance(data, list):
                    print(f"List length: {len(data)}")
            except Exception as e:
                print(f"JSON Parse Error: {e}")
    except Exception as e:
        print(f"Request Error: {e}")
    print("-" * 55)

test_url("http://localhost:8001/")
test_url("http://localhost:8000/api/users/")
