# QuickWave Bug Reports

## BUG-001: Verification email failed during account creation

### Summary
User cannot complete the account registration process because the verification email is not sent.

### Page
Sign Up Page

### Bug Type
Functional Issue

### Severity
High

### Priority
High

### Environment
- Browser: Google Chrome
- OS: Windows
- Website: QuickWave Staging

### Steps to Reproduce
1. Open the Sign Up page.
2. Enter valid user information.
3. Enter a valid email address.
4. Enter a valid password.
5. Click on "Create Account".

### Expected Result
The system should send a verification email successfully and allow the user to continue the registration process.

### Actual Result
An error message appears:
"Failed to send verification email. Please try again."

Evidence:
![BUG-001](screenshots/BUG-001.png)

---

## BUG-002: Unable to scroll down on mobile view

### Summary
Users cannot scroll down the website when accessing it from a mobile view, preventing them from viewing the remaining content.

### Page
Mobile Version / Homepage

### Bug Type
Responsive UI Issue

### Severity
Medium

### Priority
Medium

### Environment
- Device: Mobile View
- Website: QuickWave Staging

### Steps to Reproduce
1. Open the website.
2. Enable mobile view.
3. Try to scroll down the page.

### Expected Result
The user should be able to scroll smoothly and access all sections of the website.

### Actual Result
The page does not scroll down, and the user cannot access the lower content.
