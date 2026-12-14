export interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export function generateUniqueUser(): UserData {
    const uniqueId = `${Date.now()}-${Math.floor(
        Math.random() * 10000
    )}`;

    return {
        firstName: 'Sunil',
        lastName: 'Automation',
        email: `sunil.qa.${uniqueId}@example.com`,
        password: 'Test@12345',
    };
}
