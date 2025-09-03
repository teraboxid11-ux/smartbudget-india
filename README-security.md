# Security Notes

- Firestore rules: only authenticated users can read/write their own transactions.
- Functions: all input validated, only callable with auth context.
- GitHub Actions uses Firebase Service Account secret.
