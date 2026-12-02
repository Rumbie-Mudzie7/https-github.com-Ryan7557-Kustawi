const { z } = require('zod');

const EnquirySchema = z.object({
  kind: z.enum(['student', 'corporate']),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  interest: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(2000),
}).strict();

class EnquiryService {
  process(input) {
    const result = EnquirySchema.safeParse(input);
    if (!result.success) {
      const error = new Error('The enquiry details are invalid.');
      error.code = 'INVALID_ENQUIRY';
      error.status = 400;
      throw error;
    }
    return Object.freeze(result.data);
  }
}

module.exports = { EnquirySchema, EnquiryService };
