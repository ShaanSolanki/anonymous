import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Column,
    Text,
    Button
} from '@react-email/components';

interface VerificationEmailProps {
    username: string;
    otp: string;
}

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
    return (
        <Html>
            <Head />
            <Body>
                <Container>
                    <Section>
                        <Column>
                            <Text style={{ fontSize: '20px', fontWeight: 'bold' }}>
                                Verify your email
                            </Text>
                            <Text>Hello {username},</Text>
                            <Text>Your verification code is: <b>{otp}</b></Text>
                            {/* <Button href="https://your-app.com/verify">
                                Verify Email
                            </Button> */}
                        </Column>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}
