const legalAliases = {
  "privacy-policy": ["/policies/privacy"],
  "terms-of-service": ["/policies/terms"],
  "cookie-policy": ["/policies/cookies"],
  "cookie-settings": [],
  "payment-policy": [],
  "refund-policy": ["/policies/refunds"],
  "code-of-conduct": [],
  "career-services-disclaimer": [],
};

export default {
  htmlLimitedBots: /.*/,
  async redirects() {
    return Object.entries(legalAliases).flatMap(([id, aliases]) =>
      ["/" + id, ...aliases].map(source => ({
        source, destination: "/policies#" + id, permanent: true,
      })),
    );
  },
};
