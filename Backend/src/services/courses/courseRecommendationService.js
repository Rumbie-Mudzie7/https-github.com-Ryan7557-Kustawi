class CourseRecommendationService {
  constructor({ knowledgeRetriever }) {
    this.knowledgeRetriever = knowledgeRetriever;
  }

  async recommend(interests, { limit = 5 } = {}) {
    const documents = await this.knowledgeRetriever.retrieve(interests, { limit });
    return documents
      .filter((document) => document.source.startsWith('course:'))
      .slice(0, limit);
  }
}

module.exports = { CourseRecommendationService };
