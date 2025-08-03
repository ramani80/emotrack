import React from "react";
import { Container, Grid, Card, CardContent, Typography, Button, Box } from "@mui/material";
const articles = [
  {
    tag: "AI & HEALTHCARE",
    title: "The Future of AI in Healthcare: Revolutionizing Patient Care",
    date: "June 15, 2023",
    readTime: "8 min read",
    content:
      "Artificial intelligence is transforming healthcare with cutting-edge technologies like predictive analytics, personalized medicine, and efficient diagnostic systems. Machine learning algorithms now analyze medical imaging with remarkable accuracy, detecting conditions earlier than traditional methods.",
  },
  {
    tag: "TECHNOLOGY",
    title: "Quantum Computing: Breaking Boundaries in Data Processing",
    date: "June 18, 2023",
    readTime: "6 min read",
    content:
      "Quantum computers promise to solve complex problems that are impossible for classical computers. From optimizing supply chains to breaking encryption, this technology is set to revolutionize industries globally.",
  },
  {
    tag: "SUSTAINABILITY",
    title: "Green Energy Revolution: The Path to a Sustainable Future",
    date: "June 20, 2023",
    readTime: "5 min read",
    content:
      "Renewable energy is the cornerstone of a sustainable future. Innovations in solar, wind, and hydro technologies make green energy more efficient and accessible, driving the global shift away from fossil fuels.",
  },
  {
    tag: "SPACE EXPLORATION",
    title: "Mars Colonization: Humanity's Next Frontier",
    date: "July 5, 2023",
    readTime: "10 min read",
    content:
      "The dream of colonizing Mars is closer than ever. Advances in space travel and sustainable life support systems are paving the way for humanity's future on the Red Planet.",
  },
  {
    tag: "FINTECH",
    title: "Blockchain Beyond Cryptocurrency: Revolutionizing FinTech",
    date: "July 12, 2023",
    readTime: "7 min read",
    content:
      "Blockchain technology has far-reaching applications beyond cryptocurrencies, from secure digital identities to transparent supply chains and cross-border payments.",
  },
];
function Articles() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h4" fontWeight={700} color="primary.main" gutterBottom>
          Featured Articles
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Explore the latest insights and trends in technology and innovation.
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {articles.map((article, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", boxShadow: 3 }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="caption" color="secondary" gutterBottom>
                  {article.tag}
                </Typography>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {article.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {article.content}
                </Typography>
                <Typography variant="caption" color="text.disabled">
                  {article.date} • {article.readTime}
                </Typography>
              </CardContent>
              <Box sx={{ p: 2, textAlign: "right" }}>
                <Button variant="contained" color="primary">
                  Read More →
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
export default Articles;
