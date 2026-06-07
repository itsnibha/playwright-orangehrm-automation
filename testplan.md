Scope
UI Testing
Login
Product Navigation
Product Add to Cart
Remove from Cart
Checkout
API Testing
GET User
POST User
Unauthorized Access
Test Cases (10 Required)
TC ID	Scenario	Expected
TC01	Valid Login	User logged in
TC02	Invalid Login	Error displayed
TC03	Locked User Login	Error displayed
TC04	Open Product Page	Product visible
TC05	Add Product	Cart count updated
TC06	Remove Product	Item removed
TC07	Checkout Form	Order processed
TC08	Empty Checkout Form	Validation shown
TC09	API GET User	Status 200
TC10	Unauthorized API	Status 401
Edge Cases
Empty username/password
Special characters in login
Cart with multiple items
Direct URL access
API invalid endpoint
Risks
Public site downtime
UI locator changes
API response changes
Rate limiting