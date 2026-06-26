INSERT INTO admins (email, password_hash)
SELECT
'dossantospierre56@gmail.com',
'$2b$10$Qw9NXaUq4.kYjgq9UqpcIOVL0/CtPUyX7ZdvLD9tUb5ir9QdYGa/C'
WHERE NOT EXISTS (
    SELECT 1
    FROM admins
    WHERE email='dossantospierre56@gmail.com'
);