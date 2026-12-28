import express from 'express';
import cors from 'cors';
import authRoutes from '@/routes/auth.routes';
import documentRoutes from '@/routes/document.routes';
const app = express();

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true,
    })
);

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'AI Knowledge Assistant API is running',
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
export default app;
