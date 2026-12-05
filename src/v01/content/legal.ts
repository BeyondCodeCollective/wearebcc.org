/**
 * Privacy Notice and Terms of Use as CMS-ready copy. The pages' file copy is still
 * src/app/[locale]/privacy and /terms; this is what the seed loads into the legalDoc block,
 * taken from those pages word for word. Inline: **bold** and [label](url).
 */
export type LegalItem = { kind: "heading" | "subheading" | "paragraph" | "bullet"; text: string };
export type LegalDocCopy = { label: string; title: string; updated: string; items: LegalItem[] };

export const privacy: LegalDocCopy = {
  "label": "[ LEGAL ]",
  "title": "PRIVACY NOTICE",
  "updated": "Last Updated: October 2026",
  "items": [
    {
      "kind": "paragraph",
      "text": "Beyond Code Collective (\"BCC,\" \"we,\" \"us,\" or \"our\") respects your privacy. This Privacy Notice (\"Notice\") describes the processing of Personal Information (defined below) that is provided, collected, or disclosed while providing our products or services to you (\"Services\") and on the websites, applications, and online platforms that link to this Notice (collectively, \"Site\"). Please read this Notice carefully to understand our policies and practices regarding your Personal Information and how we will treat it."
    },
    {
      "kind": "heading",
      "text": "PERSONAL INFORMATION WE COLLECT"
    },
    {
      "kind": "paragraph",
      "text": "\"Personal Information\" means information that uniquely identifies, relates to, describes, or is reasonably capable of being associated with or linked to you. The categories of Personal Information we collect may include:"
    },
    {
      "kind": "bullet",
      "text": "**Contact Information** – If you submit an inquiry, register for an account, submit a donation, or provide information on or through our Site or Services, we may collect your contact information including your name, mailing address, email address, and phone number."
    },
    {
      "kind": "bullet",
      "text": "**Commercial Information** – If you submit an inquiry, or provide information on our Site, we may collect commercial information including information about Services you have shown interest in."
    },
    {
      "kind": "bullet",
      "text": "**Usage Information** – When you use our Site, we may automatically record information, including your Internet Protocol address (IP Address), geolocation of your device, browser type, referring URLs (e.g., the website you visited before coming to our Site), domain names associated with your internet service provider, and any other information regarding your interaction with our Site."
    },
    {
      "kind": "bullet",
      "text": "**Communication Information** – We may collect Personal Information contained within your communications with us via email, social media, telephone, or otherwise, and in certain cases we may use third-party service providers to do so. Where permitted by applicable law, we may collect and maintain records of calls and chats with our agents, representatives, or employees via message, chat, post, or similar functionality."
    },
    {
      "kind": "bullet",
      "text": "**Financial Information** – If you make a donation, your financial information will be securely processed by our third-party payment service provider, and we do not store your full financial account details on our systems."
    },
    {
      "kind": "heading",
      "text": "HOW WE COLLECT PERSONAL INFORMATION"
    },
    {
      "kind": "bullet",
      "text": "**Directly From You** – We collect Personal Information that you provide to us directly, for example, if you choose to contact us, request information from us or otherwise utilize our Site or Services."
    },
    {
      "kind": "bullet",
      "text": "**From Third Parties** – We may collect Personal Information from third parties, including but not limited to business partners, advertising networks, social networks, data analytics providers, mobile device providers, and Internet or mobile service providers."
    },
    {
      "kind": "bullet",
      "text": "**Through Online Tracking Technologies** – We use cookies and similar technologies to collect Personal Information automatically as you navigate our Site. For additional information regarding our use of these technologies, see the Cookies and Tracking Technologies section below."
    },
    {
      "kind": "heading",
      "text": "HOW WE USE PERSONAL INFORMATION"
    },
    {
      "kind": "paragraph",
      "text": "To the extent permitted by applicable law, we use Personal Information:"
    },
    {
      "kind": "bullet",
      "text": "**To provide and optimize our Site and Services,** such as processing donations, providing customer service, maintaining or servicing accounts, providing educational content and resources, maintaining participant and donor records, creating and maintaining business records, verifying eligibility, and undertaking or providing similar services."
    },
    {
      "kind": "bullet",
      "text": "**For internal research and development,** such as testing, verifying, and improving the quality of our Services or developing new ones."
    },
    {
      "kind": "bullet",
      "text": "**For marketing and advertising,** including using your information to send you messages, notices, newsletters, surveys, promotions, or event invitations about our own or third parties' goods and services that may be of interest to you. We also use Personal Information to conduct interest-based advertising as discussed in the Cookies and Other Tracking Technologies section below. You can also unsubscribe from any marketing emails or text messages that we may send you by following the instructions included in the email or text correspondence."
    },
    {
      "kind": "bullet",
      "text": "**For communicating with you,** such as responding to your questions and comments or notifying you of changes to our Site or Services."
    },
    {
      "kind": "bullet",
      "text": "**For legal, security, or safety reasons,** such as protecting our and our users' safety, property, or rights; complying with legal requirements; enforcing our terms, conditions, and policies; detecting, preventing, and responding to security incidents; and protecting against malicious, deceptive, fraudulent, or illegal activity."
    },
    {
      "kind": "bullet",
      "text": "**As part of a corporate transaction,** such as in connection with the sale of part or all of our assets or business, the acquisition of part or all of another business or another business' assets, or another corporate transaction, including bankruptcy."
    },
    {
      "kind": "bullet",
      "text": "**To fulfill any other purpose** for which you provide it, including purposes described when you provide the information or give your consent."
    },
    {
      "kind": "heading",
      "text": "HOW WE DISCLOSE PERSONAL INFORMATION"
    },
    {
      "kind": "paragraph",
      "text": "We may disclose aggregated information about our users, and information that does not identify any individual, without restriction."
    },
    {
      "kind": "paragraph",
      "text": "We may disclose your Personal Information with your consent or in the following circumstances:"
    },
    {
      "kind": "bullet",
      "text": "**Employees and Other Personnel** – We may share Personal Information with our employees and personnel (such as contractors) who have a need to know the information for our business purposes."
    },
    {
      "kind": "bullet",
      "text": "**Service Providers** – We disclose your Personal Information with the service providers that we use to support our business, including but not limited to, data analytics providers, website hosting providers, and other technology providers."
    },
    {
      "kind": "bullet",
      "text": "**Business Partners** – We may disclose Personal Information with trusted business partners. For example, we may disclose your Personal Information with a company whose products or services we think may be of interest to you or who we co-sponsor a promotion or service with."
    },
    {
      "kind": "bullet",
      "text": "**Ad Tech Companies and Other Providers** – We may share or make available limited Personal Information (such as mobile device identifiers) with ad tech companies and other online service providers. When we share your Personal Information in this context, we follow applicable legal requirements, which may require that we provide opt-out rights or other individual rights."
    },
    {
      "kind": "bullet",
      "text": "**Legal Obligation or Safety Reasons** – We may disclose Personal Information to a third party when we have a good faith belief that such disclosure of Personal Information is reasonably necessary to (a) satisfy or comply with any requirement of law, regulation, legal process, or enforceable governmental request, (b) enforce or investigate a potential violation of any agreement you have with us, (c) detect, prevent, or otherwise respond to fraud, security or technical concerns, (d) support auditing and compliance functions, or (e) protect the rights, property, or safety of BCC, its employees and clients, or the public against harm."
    },
    {
      "kind": "bullet",
      "text": "**Merger or Change of Control** – We may disclose Personal Information to third parties as necessary if we are involved in a merger, acquisition, or any other transaction involving a change of control in our business, including but not limited to, a bankruptcy or similar proceeding. Where legally required, we will give you notice prior to such disclosure."
    },
    {
      "kind": "bullet",
      "text": "**Other** – We may disclose Personal Information to third parties when explicitly requested by or consented to by you, or for the purposes for which you disclosed the Personal Information to us as indicated at the time and point of the disclosure (or as was obvious at the time and point of disclosure)."
    },
    {
      "kind": "heading",
      "text": "COOKIES AND OTHER TRACKING TECHNOLOGIES"
    },
    {
      "kind": "paragraph",
      "text": "We and our service providers may use cookies and similar technologies to collect usage and browser information about how you use our Site. The technologies we use for this automatic data collection may include cookies and web beacons that permit us to verify system and server integrity and generate statistics around the popularity of certain content. We process the information collected through such technologies, which may include or be combined with Personal Information, to help operate certain features of our Site, to enhance your experience through personalization, and to help us better understand the features of our Site that you and other users are most interested in."
    },
    {
      "kind": "subheading",
      "text": "Website Delivery and Appearance"
    },
    {
      "kind": "paragraph",
      "text": "We may use third-party providers to enable certain customer interaction opportunities, content delivery (like audio or video), or other service capabilities. For example, we partner with companies like YouTube to deliver specific content delivery like audio and video. For more information about how YouTube collects and uses your data, visit Google's Privacy Policy."
    },
    {
      "kind": "subheading",
      "text": "Website Analytics and Session Replay"
    },
    {
      "kind": "paragraph",
      "text": "We use analytics and session replay services, that use cookies and other technologies that collect your Personal Information, to assist us with analyzing our Site traffic and site usage to optimize, maintain, and secure our Site and inform subsequent business decisions (including, e.g., advertising). These include, but are not limited to, Google Analytics. To learn more about how Google uses data, visit Google's Privacy Policy and Google's page on \"How Google uses data from sites or apps that use our services.\" You may download the Google Analytics Opt-out Browser Add-on for each web browser you use, but this does not prevent the use of other analytics tools. To learn more about Google Analytics cookies, visit Google Analytics Cookie Usage on Websites."
    },
    {
      "kind": "subheading",
      "text": "Advertising Pixels"
    },
    {
      "kind": "paragraph",
      "text": "We use the Meta Pixel, provided by Meta Platforms, Inc., on our Site. The Meta Pixel collects information about how you use our Site, such as the pages you visit and when you subscribe to our newsletter, and shares it with Meta. We use this information to measure the results of our ads and to show our programs to people who may be interested in them. Meta may use this information under its own privacy policy. You can opt out of interest-based advertising through your Meta ad settings or through the opt out pages listed below."
    },
    {
      "kind": "subheading",
      "text": "Interest-Based Advertising"
    },
    {
      "kind": "paragraph",
      "text": "We may also allow or enable third parties to collect Personal Information to provide their interest-based advertising on behalf of our products and services, or their own. Interest-based advertising occurs when advertisements are shown to you based on information collected from your online interactions over time and across multiple websites, devices, or online services that you visit or use."
    },
    {
      "kind": "paragraph",
      "text": "We do not control these third parties' collection or use of your information for these purposes, or the opt-out options they may individually offer you via their terms, conditions, and privacy policies. If you have any questions about an advertisement or other targeted content, you should contact the responsible provider directly."
    },
    {
      "kind": "subheading",
      "text": "Selling Personal Information"
    },
    {
      "kind": "paragraph",
      "text": "While we do not sell Personal Information in exchange for monetary consideration, we do disclose Personal Information for other benefits that could be deemed a \"sale\" under various data protection laws because it is sometimes broadly defined to include activities such as the delivery of interest-based advertising on websites or allowing third parties to receive certain information, such as cookies, IP address, and/or browsing behavior."
    },
    {
      "kind": "subheading",
      "text": "Cookie Choices"
    },
    {
      "kind": "paragraph",
      "text": "To manage your preferences with respect to these technologies, you can:"
    },
    {
      "kind": "bullet",
      "text": "Customize your browser settings to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable certain cookies, please note that some parts of our Site may not function properly. These settings may be lost and require reconfiguration if you delete your cookies."
    },
    {
      "kind": "bullet",
      "text": "Block the collection and use of your information by online platforms and ad tech companies for the purpose of serving interest-based advertising by visiting the opt out pages of the self-regulatory programs of which those companies are members: National Advertising Initiative and Digital Advertising Alliance. Please note that even if you opt out of interest-based advertising, you may still see \"contextual\" ads which are based on the context of what you are looking at on the websites and pages you visit."
    },
    {
      "kind": "bullet",
      "text": "Review and execute any provider-specific instructions to customize your preferences or opt-out of certain processing, including interest-based advertising, by third-party service providers. For example, to opt-out of this type of advertising by Google, customize your ad preferences, or limit Google's collection or use of your data, visit Google's Safety Center and Google's Ad Settings and follow Google's personalized ad opt-out instructions."
    },
    {
      "kind": "heading",
      "text": "HOW LONG WE KEEP YOUR PERSONAL INFORMATION"
    },
    {
      "kind": "paragraph",
      "text": "We retain your Personal Information for as long as needed: (i) to conduct business with you; (ii) fulfill the purposes outlined in this Notice; and (iii) to comply with our legal obligations, resolve disputes, and enforce any agreements. Criteria we will use to determine how long to retain your Personal Information include the nature and length of our business relationship with you; our legal rights, obligations, and retention requirements; and if we have an ongoing business purpose for retaining your Personal Information."
    },
    {
      "kind": "heading",
      "text": "LINKS TO THIRD-PARTY WEBSITES"
    },
    {
      "kind": "paragraph",
      "text": "We are not responsible for the practices employed by any websites or services linked to or from our Site, including the information or content contained within them. We encourage you to investigate and ask questions before disclosing Personal Information to third parties, since any Personal Information disclosed will be handled in accordance with the applicable third party's privacy policy."
    },
    {
      "kind": "paragraph",
      "text": "In some cases, we offer links to social media platforms (like Facebook, Instagram, LinkedIn, and X (formerly known as Twitter)) that enable you to easily connect with us or share information on social media. Any content you post via these social media pages is subject to the Terms of Use and Privacy Policies for those platforms."
    },
    {
      "kind": "heading",
      "text": "INTERNATIONAL USE"
    },
    {
      "kind": "paragraph",
      "text": "If you are visiting our Site from outside of the United States, please note that our Site is hosted in the United States. Where permitted by applicable law, we may transfer the Personal Information we collect about you to the United States and other jurisdictions that may not be deemed to provide the same level of data protection as your home country, as necessary for the purposes set out in this Notice."
    },
    {
      "kind": "heading",
      "text": "HOW WE PROTECT PERSONAL INFORMATION"
    },
    {
      "kind": "paragraph",
      "text": "We have implemented commercially reasonable measures designed to secure your Personal Information from accidental loss and from unauthorized access, use, alteration, and disclosure. Unfortunately, the transmission of information via the internet is not completely secure. Despite these efforts to store Personal Information in a secure environment, we cannot guarantee the security of Personal Information during its transmission or its storage on our systems."
    },
    {
      "kind": "heading",
      "text": "CHILDREN'S PRIVACY"
    },
    {
      "kind": "paragraph",
      "text": "We do not knowingly collect or solicit any Personal Information from children, as defined under applicable law, without verified written parental consent, and we have no actual knowledge of selling Personal Information of minors under 16 years of age. If we learn that we have collected Personal Information from a child, we will promptly take steps to delete that information. If you believe we might have any information from or about a child, please contact us at [info@wearebcc.org](mailto:info@wearebcc.org)."
    },
    {
      "kind": "heading",
      "text": "CHANGES TO THIS NOTICE"
    },
    {
      "kind": "paragraph",
      "text": "Please note that we may modify or update this Notice from time to time, so please review it periodically. If we make material changes to how we treat Personal Information, we will notify you according to applicable law. Unless otherwise indicated, any changes to this Notice will apply immediately upon posting to our Site. You are responsible for periodically visiting our Site and this Notice to check for any changes."
    },
    {
      "kind": "heading",
      "text": "CONTACT US"
    },
    {
      "kind": "paragraph",
      "text": "If you have any questions about our practices or this Notice, please contact us at [info@wearebcc.org](mailto:info@wearebcc.org)."
    },
    {
      "kind": "paragraph",
      "text": "© 2026 Beyond Code Collective, Inc. All Rights Reserved."
    }
  ]
};

export const terms: LegalDocCopy = {
  "label": "[ LEGAL ]",
  "title": "TERMS OF USE",
  "updated": "Effective Date: March 2026",
  "items": [
    {
      "kind": "paragraph",
      "text": "These Terms of Use (\"Terms\") govern your access to this website, which is operated by Beyond Code Collective (\"BCC\") (collectively, the \"Site\"). BY ACCESSING OR USING THE SITE, YOU (\"YOU\") AGREE THAT YOU HAVE READ AND UNDERSTAND THESE TERMS. IF YOU DO NOT AGREE WITH THESE TERMS, DO NOT ACCESS OR USE THE SITE."
    },
    {
      "kind": "paragraph",
      "text": "We may modify these Terms at any time. All changes will be effective immediately upon posting to the Site. Material changes will be conspicuously posted on the Site or otherwise communicated to you. By using the Site after changes are posted, you agree to those changes."
    },
    {
      "kind": "heading",
      "text": "CONTENT"
    },
    {
      "kind": "paragraph",
      "text": "The Site, including its text, audio, video, graphics, charts, photographs, interfaces, icons, software, computer code, data, trademarks, logos, slogans, documentation, other components and content, and the design, selection, and arrangement of content, and all intellectual property rights in the foregoing (collectively, the \"Content\") are exclusively the property of BCC or, as applicable, its vendors or licensors. Except for the rights expressly granted to you in the next section, BCC reserves all other rights in and to the Site and Content, including all intellectual property rights."
    },
    {
      "kind": "heading",
      "text": "USE RIGHTS"
    },
    {
      "kind": "paragraph",
      "text": "You may only use the Site or Content for your personal, non-exclusive use in the United States, so long as you comply with these Terms and all other terms posted throughout the Site as applicable to you (if any), and all applicable laws. You may only use the Site and the Content for their intended purposes for which they are made available to you by BCC."
    },
    {
      "kind": "heading",
      "text": "DONATIONS"
    },
    {
      "kind": "paragraph",
      "text": "By making a donation on the Site, you acknowledge and agree to the following:"
    },
    {
      "kind": "bullet",
      "text": "All donations made via the Site are intended to support the activities, including charity activities, of BCC."
    },
    {
      "kind": "bullet",
      "text": "By donating money through the Site, you represent and warrant that any donation you make is legal in your jurisdiction and that you are authorized to use the payment method you have selected."
    },
    {
      "kind": "bullet",
      "text": "Donations are processed by our third-party payment processor. When making a donation via the Site, you agree to any terms, conditions, or privacy policies of the third-party payment processor being utilized. When making an online donation, you will be prompted to make a one-time gift or a recurring gift. If you choose to make a recurring gift, you authorize periodic payments (e.g., monthly, quarterly, annually, etc.) made on the same form of payment in which you are making your initial payment. You will receive an email each month to the email address we have on file for you prior to the recurring gift being charged to your credit or debit card."
    },
    {
      "kind": "bullet",
      "text": "Donations may be subject to transaction processing fees, which may vary depending on the payment method used. The amount donated may be reduced by these processing fees."
    },
    {
      "kind": "bullet",
      "text": "All donations made through this website are final and non-refundable, except as required by law."
    },
    {
      "kind": "bullet",
      "text": "BCC is a tax-exempt organization under Section 501(c)(3) of the Internal Revenue Code. As such, your donation may be tax-deductible, subject to applicable tax laws. We make no representation as to whether all or any portion of your donations, including, if any, processing fees, are tax deductible. We will have no liability for any claim by any federal, state, local or any other tax authority with respect to the characterization on any applicable tax return of any donation by you. You should consult your tax advisor as to the amount of your donation that is tax deductible."
    },
    {
      "kind": "bullet",
      "text": "While BCC makes every effort to ensure the proper use of donated funds, we cannot guarantee specific outcomes from donations. All donations are used in furtherance of BCC's mission and activities, but specific use or success is not guaranteed."
    },
    {
      "kind": "heading",
      "text": "USE OF MARKS"
    },
    {
      "kind": "paragraph",
      "text": "BCC owns certain trademarks, names, logos, insignia, or service marks (\"Marks\"). You do not have the right to use any Marks except as expressly agreed to in writing by BCC. In addition, the Site may contain third-party marks and third-party copyrighted materials, which are the property of their respective owners. Nothing in these Terms grants to you any rights in or to those third-party marks or materials without such third-party's consent."
    },
    {
      "kind": "heading",
      "text": "INTELLECTUAL PROPERTY RIGHTS"
    },
    {
      "kind": "paragraph",
      "text": "The Site and Content are protected by copyright, trademark, and other intellectual property laws. Any unauthorized use of any trademarks, trade dress, copyrighted materials, or any other intellectual property belonging to BCC or any third party is strictly prohibited and may be prosecuted to the fullest extent of the law."
    },
    {
      "kind": "heading",
      "text": "COMPLIANCE WITH LAWS"
    },
    {
      "kind": "paragraph",
      "text": "In connection with your access to and use of the Site, you are responsible for complying with all applicable laws, regulations, and rules of all relevant jurisdictions, including all applicable rules regarding online conduct."
    },
    {
      "kind": "heading",
      "text": "CHILDREN'S INFORMATION"
    },
    {
      "kind": "paragraph",
      "text": "The Site is not directed at children under the age of eighteen (18) years old. If you are under eighteen (18) years old, you must immediately stop using the Site."
    },
    {
      "kind": "heading",
      "text": "RESTRICTIONS ON YOUR USE OF THE SITE"
    },
    {
      "kind": "bullet",
      "text": "You will not copy, duplicate, sell, publish, post, license, rent, distribute, modify, translate, adapt, reverse-engineer, or create derivative works of the Site or Content without BCC's prior written consent."
    },
    {
      "kind": "bullet",
      "text": "You will not use the Site for unlawful purposes."
    },
    {
      "kind": "bullet",
      "text": "You will not submit inaccurate, incomplete, or out-of-date information via the Site, commit fraud or falsify information in connection with your use of the Site, including using stolen, expired, or invalid payment information for donation purposes."
    },
    {
      "kind": "bullet",
      "text": "You will not make donations or conduct financial transactions on behalf of another person or entity without appropriate consent."
    },
    {
      "kind": "bullet",
      "text": "You will not engage in data mining or similar data gathering or extraction activities from the Site. You will not use the Site to harvest email addresses, names, or other information of the users of the Site or to spam other users of the Site."
    },
    {
      "kind": "bullet",
      "text": "You will not access, use, or copy any portion of the Site or Content, through the use of indexing agents, spiders, scrapers, bots, web crawlers, or other automated devices or mechanisms."
    },
    {
      "kind": "bullet",
      "text": "You will not use the Site to post, transmit, input, upload, or otherwise provide any information or material that contains any viruses, worms, Trojan horses, malware, ransomware, adware, or other harmful computer code that may disable, damage, impair, or otherwise interfere with the Site, the servers used to make the Site available, or any other network, computers, hardware, software or systems."
    },
    {
      "kind": "bullet",
      "text": "You will not engage in activities that aim to render the Site or associated services inoperable or to make their use more difficult."
    },
    {
      "kind": "bullet",
      "text": "You may not frame, mirror, or circumvent the navigational structure of any part of the Site."
    },
    {
      "kind": "bullet",
      "text": "You may not upload, distribute, or transmit, or post anything to or through the Site that: (i) is fraudulent, libelous, obscene, pornographic, indecent, violent, offensive, hate speech, harassing, threatening, defamatory, harms another person, or the like; (ii) invades the privacy of another or includes the confidential or proprietary information of another; or (iii) is protected by intellectual property rights without the express prior written consent of the owner of such intellectual property rights."
    },
    {
      "kind": "bullet",
      "text": "You may not engage in any conduct while using the Site that BCC considers inappropriate, unauthorized, or contrary to the intended purpose of the Site."
    },
    {
      "kind": "heading",
      "text": "FEEDBACK AND OTHER CONTENT SUBMITTED BY YOU"
    },
    {
      "kind": "paragraph",
      "text": "If you submit comments or feedback to us regarding the Site or its Content, or any other comments, questions, requests, content or information that is not personal information (\"Feedback\"), we may use any comments and feedback that you send us in our discretion and without attribution or compensation to you."
    },
    {
      "kind": "heading",
      "text": "SOCIAL MEDIA"
    },
    {
      "kind": "paragraph",
      "text": "Links to BCC's social media pages (e.g. Facebook, Twitter, LinkedIn, and YouTube) may be included on the Site (\"Social Media Pages\"). Because anyone may post or tag on Social Media Pages, posts do not necessarily reflect BCC's views. We reserve the right to remove anything from our Social Media Pages, in our sole discretion. We may also take steps to block users from access to our Social Media Pages who violate these Terms. If we follow, like, favorite, share, or re-post an individual's content on our Social Media Pages, that is not an endorsement by BCC of that third party or any service or company they represent."
    },
    {
      "kind": "heading",
      "text": "NO WARRANTY"
    },
    {
      "kind": "paragraph",
      "text": "THE SITE AND CONTENT ARE PROVIDED \"AS IS,\" \"AS AVAILABLE,\" AND WITHOUT ANY WARRANTY OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, BCC EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND WITH RESPECT TO THE SITE AND CONTENT, EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, AND ANY WARRANTIES ARISING FROM STATUTE, SUCH AS COURSE OF PERFORMANCE, COURSE OF DEALING OR USAGE IN TRADE."
    },
    {
      "kind": "paragraph",
      "text": "BCC MAKES COMMERCIALLY REASONABLE EFFORTS TO ENSURE THAT ALL CONTENT ON THE SITE IS ACCURATE AND RELIABLE, BUT NEITHER ACCURACY NOR RELIABILITY ARE GUARANTEED. BCC DOES NOT WARRANT OR GUARANTEE THE QUALITY, COMPLETENESS, TIMELINESS, OR AVAILABILITY OF THE SITE OR CONTENT. BCC DOES NOT WARRANT OR GUARANTEE THAT THE SITE OR CONTENT WILL BE UNINTERRUPTED OR ERROR-FREE, THAT ANY DEFECTS IN THE SITE OR CONTENT WILL BE CORRECTED, OR THAT THE SITE OR THE SERVERS THAT MAKE THE SITE AVAILABLE ARE FREE OF VIRUSES OR OTHER HARMFUL CONDITIONS OR COMPONENTS."
    },
    {
      "kind": "paragraph",
      "text": "WITHOUT LIMITING THE GENERALITY OF THE FOREGOING, WE DO NOT WARRANT OR ENDORSE ANY THIRD-PARTY CONTENT."
    },
    {
      "kind": "heading",
      "text": "LIMITATION OF LIABILITY"
    },
    {
      "kind": "paragraph",
      "text": "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT WILL BCC OR ITS DIRECTORS, OFFICERS, OWNERS, EMPLOYEES, CONTRACTORS, REPRESENTATIVES, CONSULTANTS, VOLUNTEERS, AGENTS, SUPPLIERS, ATTORNEYS OR LICENSORS (TOGETHER, \"BCC PARTY(IES)\") BE LIABLE FOR ANY DIRECT, INDIRECT, SPECIAL, INCIDENTAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL LOSS OR DAMAGE, ARISING OUT OF OR IN CONNECTION WITH THE SITE OR CONTENT, OR YOUR ACCESS TO OR USE OF, OR INABILITY TO ACCESS OR USE, THE SITE OR CONTENT, REGARDLESS OF THE FORM OF ACTION, WHETHER THE CLAIM IS BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, WARRANTY, OR OTHERWISE, AND EVEN IF A BCC PARTY HAS EXPRESS KNOWLEDGE OF THE POSSIBILITY OF THE LOSS OR DAMAGE."
    },
    {
      "kind": "paragraph",
      "text": "YOUR SOLE AND EXCLUSIVE REMEDY IS TO STOP ACCESSING AND USING THE SITE OR CONTENT."
    },
    {
      "kind": "paragraph",
      "text": "WITHOUT LIMITING THE FOREGOING, IN NO EVENT WILL THE AGGREGATE LIABILITY OF THE BCC PARTIES ARISING OUT OF OR IN CONNECTION WITH THE SITE OR CONTENT, OR YOUR ACCESS TO OR USE OF, OR INABILITY TO ACCESS OR USE, THE SITE OR CONTENT EXCEED $100 U.S.D., EVEN IF ANY REMEDY PROVIDED FAILS OF ITS ESSENTIAL PURPOSE."
    },
    {
      "kind": "paragraph",
      "text": "SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES, SO SOME OF THE ABOVE EXCLUSIONS AND LIMITATIONS MAY NOT APPLY TO YOU."
    },
    {
      "kind": "heading",
      "text": "INDEMNIFICATION"
    },
    {
      "kind": "paragraph",
      "text": "YOU SHALL INDEMNIFY, DEFEND AND HOLD HARMLESS THE BCC PARTIES FROM AND AGAINST ALL LOSSES, CLAIMS, LIABILITIES, DEMANDS, COMPLAINTS, ACTIONS, DAMAGES, JUDGMENTS, SETTLEMENTS, FINES, PENALTIES, EXPENSES, AND COSTS (INCLUDING WITHOUT LIMITATION REASONABLE ATTORNEYS' FEES) THAT ARISE OUT OF OR IN CONNECTION WITH (A) YOUR VIOLATION OF APPLICABLE LAWS, (B) YOUR MISUSE OF THE SITE OR ANY CONTENT, AND (C) YOUR BREACH OF THESE TERMS OR ANY OTHER TERMS ON THE SITE. WE RESERVE, AND YOU GRANT TO US, THE EXCLUSIVE RIGHT TO ASSUME THE DEFENSE AND CONTROL OF ANY MATTER SUBJECT TO INDEMNIFICATION BY YOU (SUBJECT TO YOUR CONTINUING INDEMNIFICATION)."
    },
    {
      "kind": "heading",
      "text": "THIRD-PARTY WEBSITES AND CONTENT"
    },
    {
      "kind": "paragraph",
      "text": "The Site may link to, or be linked to, websites not maintained or controlled by BCC. Those links are provided as a convenience to the visitors of our Site. BCC is not responsible for examining or evaluating the content or accuracy of third-party websites linked through the Site. BCC does not warrant or endorse any third-party website or any products or services made available through those websites. When leaving the Site, it is the terms and privacy notice of that third party that govern your use of the third-party site (and such third-party's use of your personal information), not these Terms."
    },
    {
      "kind": "paragraph",
      "text": "The Site may also contain certain third-party content. We provide third-party content for your convenience, not as an endorsement. The presence of third-party content does not mean that BCC has reviewed the third-party content or that there is any association between BCC and any third party. You access third-party content at your sole risk. BCC has no responsibility for any third-party content. Nothing in these Terms grants you any rights to any third-party content."
    },
    {
      "kind": "heading",
      "text": "LINKING TO THE SITE"
    },
    {
      "kind": "paragraph",
      "text": "You are prohibited from linking to the Site on your website or elsewhere without the prior express written consent of BCC. If BCC grants you a right to link to the Site, certain terms may apply, and BCC reserves the right to revoke such consent at any time. You are responsible for any costs incurred by BCC in enforcing its rights under this Section."
    },
    {
      "kind": "heading",
      "text": "USE IN THE UNITED STATES"
    },
    {
      "kind": "paragraph",
      "text": "The Site is intended for use in the United States only. We do not guarantee that use of the Site will be available or permitted in any location other than the United States. If you choose to access the Site from a location other than the United States, you do so at your own risk. THE EXISTENCE OF THE SITE OR ANY CONTENT SHALL NOT BE CONSTRUED AS BCC OR THE BCC PARTIES OFFERING SUCH SITE OR CONTENT TO PERSONS IN JURISDICTIONS WHERE THE PROVISION OF SUCH SITE OR CONTENT IS PROHIBITED BY LAW."
    },
    {
      "kind": "heading",
      "text": "TERMINATION"
    },
    {
      "kind": "paragraph",
      "text": "If you violate applicable laws or these Terms, you are immediately prohibited from further use of the Site or Content, and we may restrict your access to your Account or the Site or Content. BCC may suspend or terminate your use of the Site or any Content, in whole or in part, at any time in its sole discretion for any reason. BCC shall not be liable to you or anyone else for any damages arising from or related to BCC's suspension or termination of your use or access to the Site or the Content, or in the event BCC modifies, discontinues or restricts the availability of your use the Site or the Content (in whole or in part)."
    },
    {
      "kind": "heading",
      "text": "SITE UNAVAILABILITY"
    },
    {
      "kind": "paragraph",
      "text": "Without limiting the generality of the previous section, the Site or Content may be unavailable or limited for various reasons, and we shall not be liable to you for any such unavailability, including without limitation (a) hardware, software, server, network, or telecommunications failures, (b) severe weather, war, riot, act of God, fire, earthquake, strike, labor shortage, etc., (c) regulatory restrictions and other acts of government, (d) interruptions due to utility and power companies, and (e) interruptions due to hacking or other malicious intrusion."
    },
    {
      "kind": "heading",
      "text": "COOPERATION WITH LAW ENFORCEMENT"
    },
    {
      "kind": "paragraph",
      "text": "BCC will cooperate with law enforcement if you are suspected of having violated applicable laws. YOU WAIVE AND HOLD BCC AND THE BCC PARTIES HARMLESS FOR ANY COOPERATION WITH, OR DISCLOSURE OF YOUR INFORMATION TO, LAW ENFORCEMENT RELATING TO YOUR SUSPECTED VIOLATION OF APPLICABLE LAWS."
    },
    {
      "kind": "heading",
      "text": "GOVERNING LAW"
    },
    {
      "kind": "paragraph",
      "text": "These Terms will be governed by and construed, interpreted, and enforced in accordance with the laws of the State of California without reference to its conflicts or choice of law principles. Any arbitration or court proceeding will take place in Oakland, California and you hereby consent to the exclusive jurisdiction and venue of the state or Federal courts in Oakland, California. You irrevocably submit and consent to the personal jurisdiction of such courts. Any cause of action or other claim brought by you with respect to the Site or Content must be commenced within one year after the cause of action or claim arises."
    },
    {
      "kind": "heading",
      "text": "ASSIGNMENT"
    },
    {
      "kind": "paragraph",
      "text": "We may assign our rights and delegate our duties under these Terms at any time to any party without notice to you. You may not assign your rights or delegate your duties under these Terms without our prior written consent. These Terms inure to the benefit of BCC's successors and assigns."
    },
    {
      "kind": "heading",
      "text": "ENTIRE AGREEMENT"
    },
    {
      "kind": "paragraph",
      "text": "These Terms and any terms posted throughout the Site (if any) are the entire agreement between you and BCC with respect to your access to and use of the Site."
    },
    {
      "kind": "heading",
      "text": "WAIVER"
    },
    {
      "kind": "paragraph",
      "text": "BCC's failure to enforce any provision of these Terms will not constitute a waiver of that provision or any other provision. Any waiver of any provision of these Terms will be effective only if in writing and signed by BCC."
    },
    {
      "kind": "heading",
      "text": "SEVERABILITY"
    },
    {
      "kind": "paragraph",
      "text": "If any provision of these Terms is held invalid, void, or unenforceable, that provision will be severed from the remaining provisions and the remaining provisions will remain in full force and effect. The headings in these Terms are for convenience only and do not affect the interpretation of these Terms."
    },
    {
      "kind": "heading",
      "text": "ELECTRONIC COMMUNICATIONS"
    },
    {
      "kind": "paragraph",
      "text": "These Terms and any other documentation, agreements, notices, or communications between you and BCC may be provided to you electronically to the extent permissible by law."
    },
    {
      "kind": "heading",
      "text": "CONTACT US"
    },
    {
      "kind": "paragraph",
      "text": "Please direct any questions and concerns regarding these Terms to us by emailing [info@wearebcc.org](mailto:info@wearebcc.org)."
    },
    {
      "kind": "paragraph",
      "text": "© 2026 Beyond Code Collective, Inc. All Rights Reserved."
    }
  ]
};
