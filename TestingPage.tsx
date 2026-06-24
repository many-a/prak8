import { Box, Container, Stack, Typography } from '@mui/material';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Quiz from './features/Quiz';

function TestingPage() {
  return (
    <Box>
      <Navbar active="testing" />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Box
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              background: 'linear-gradient(135deg, #0c3b70 0%, #2d67ab 100%)',
              color: '#ffffff',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              Проверь себя
            </Typography>
            <Typography sx={{ maxWidth: 860, color: 'rgba(255,255,255,0.86)' }}>
              Тест по теме автомобилей включает задания на сопоставление,
              сортировку и выбор ответов. После прохождения можно проверить
              результаты по каждому вопросу и начать заново.
            </Typography>
          </Box>
          <Quiz />
        </Stack>
      </Container>
      <Footer />
    </Box>
  );
}

export default TestingPage;
