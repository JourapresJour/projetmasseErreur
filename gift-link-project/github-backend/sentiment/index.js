// Import the natural npm package
const natural = require('natural');
const tokenizer = new natural.WordTokenizer();
const Analyzer = natural.SentimentAnalyzer;
const stemmer = natural.PorterStemmer;
const analyzer = new Analyzer("English", stemmer, "afinn");

function analyzeSentiment(text) {
    try {
        const tokens = tokenizer.tokenize(text);
        return analyzer.getSentiment(tokens);
    } catch (error) {
        console.error('Sentiment analysis error:', error);
        return 0;
    }
}

module.exports = {
    analyzeSentiment
};
