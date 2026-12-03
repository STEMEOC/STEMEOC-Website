// Child Protection Policy STEMEOC_P001 v4.0, from public/docs/child-protection-policy.pdf. English only.

export type PolicyBlock =
  | { p: string }
  | { h: string }
  | { list: readonly string[] }
  | { defs: readonly (readonly [string, string])[] };

export type PolicySection = { id: string; num: string; title: string; sub?: boolean; blocks: readonly PolicyBlock[] };

export const POLICY_META = {
  code: "STEMEOC_P001 v4.0",
  effective: "December 2026",
  review: "December 2028",
  approvedBy: "Senior Management of STEMEOC (the Director and the Vice Chairperson)",
  signedBy: "Ms. Eang Nithijounie Dene, Executive Director",
  pdf: "/docs/child-protection-policy.pdf",
};

export const POLICY_SECTIONS: readonly PolicySection[] = [
  {
    id: "introduction",
    num: "1",
    title: "Introduction",
    blocks: [
      {
        p: "STEM Education Organization for Cambodia (STEMEOC) is a local non-governmental organisation based in Phnom Penh, Cambodia, and has been officially registered since 2016. STEMEOC is committed to advancing STEM education and expanding equitable access to learning opportunities across Cambodia. Through its educational programmes, festivals, competitions, exhibitions and workshops, STEMEOC seeks to foster curiosity, creativity and innovation among primary, secondary and university students.",
      },
      {
        p: "STEMEOC is fully committed to child protection and adopts a zero-tolerance approach towards all forms of child abuse, neglect and exploitation. STEMEOC recognises that every child has the right to protection from harm and that all adults have a shared responsibility to uphold this right.",
      },
      {
        p: "This Child Protection Policy outlines STEMEOC's commitment to creating and maintaining a safe, inclusive and supportive environment for all children who engage with the organisation. It establishes the minimum standards of conduct, responsibilities and procedures for preventing, identifying, reporting and responding to child protection concerns.",
      },
      {
        p: "STEMEOC takes its responsibility to promote child-safe practices seriously and shall take proactive measures to identify and mitigate child protection risks across all aspects of its operations. This includes implementing safe recruitment practices, preventing individuals who pose a risk to children from engaging in relevant organisational activities, and taking appropriate disciplinary and corrective action in response to breaches of this policy.",
      },
      {
        p: "All STEMEOC personnel, including board members, employees, interns, volunteers, consultants and contractors, are required to comply with this policy, STEMEOC's Code of Conduct and other relevant organisational policies. Their commitment to upholding these standards shall be formally acknowledged through signing this policy and the STEMEOC Policy Commitment Statement.",
      },
    ],
  },
  {
    id: "goals",
    num: "1.1",
    title: "Goals",
    sub: true,
    blocks: [
      {
        p: "The overall goal of this policy is to safeguard all children who engage with STEMEOC from all forms of abuse, neglect, exploitation and harm. It seeks to promote a safe and protective environment for children and ensure that effective measures are in place to prevent and respond to child protection concerns.",
      },
    ],
  },
  {
    id: "objectives",
    num: "1.2",
    title: "Objectives",
    sub: true,
    blocks: [
      {
        p: "The objective of this policy is to provide practical guidance for preventing and responding to child abuse, neglect, exploitation and other forms of harm across all STEMEOC activities and operations. It establishes a framework of principles, procedures and measures to be implemented by all STEMEOC personnel, as well as partner organisations and external contractors involved in its activities. This policy also represents a formal commitment by STEMEOC and its personnel to uphold and comply with the child protection principles, standards and procedures set out herein.",
      },
    ],
  },
  {
    id: "principles",
    num: "1.3",
    title: "Guiding Principles",
    sub: true,
    blocks: [
      {
        p: "This policy is informed by the principles of the United Nations Convention on the Rights of the Child (UNCRC) and is guided by the following commitments:",
      },
      {
        defs: [
          [
            "Zero tolerance of child abuse, neglect and exploitation",
            "STEMEOC adopts a zero-tolerance approach towards all forms of child abuse, neglect and exploitation. STEMEOC shall implement appropriate recruitment, screening, training and accountability measures to ensure that its personnel uphold child protection standards. STEMEOC shall not knowingly engage or employ any individual who poses an unacceptable risk to children. All child protection concerns shall be taken seriously and addressed promptly and appropriately.",
          ],
          [
            "Proactive management of child protection risks",
            "While it may not be possible to eliminate all child protection risks, STEMEOC recognises that proactive and effective risk management can significantly reduce the likelihood of harm. STEMEOC is committed to identifying, assessing, mitigating and monitoring child protection risks across its activities and operations.",
          ],
          [
            "Shared responsibility for child protection",
            "STEMEOC recognises its legal, ethical and organisational responsibilities towards child protection. Child protection is a shared responsibility across all levels of the organisation and requires the active cooperation and commitment of all personnel, partners, contractors, visitors, supporters and sponsors.",
          ],
          [
            "Best interests of the child",
            "The best interests of the child shall be a primary consideration in all decisions and actions affecting children. STEMEOC is committed to protecting children's physical and emotional well-being, dignity, safety and development. Child protection considerations shall take precedence over competing organisational interests.",
          ],
          [
            "Non-discrimination and equal protection",
            "Every child has an equal right to protection, regardless of age, gender, disability, ethnicity, nationality, religion, socioeconomic background or any other status. STEMEOC is committed to providing an inclusive and protective environment that recognises and responds to the diverse needs and circumstances of children.",
          ],
          [
            "Respect for children's views and participation",
            "STEMEOC recognises children's right to express their views on matters affecting them. Children shall be provided with safe, accessible and age-appropriate opportunities to express their views, raise concerns and participate in decisions affecting their safety and well-being.",
          ],
        ],
      },
    ],
  },
  {
    id: "scope",
    num: "1.4",
    title: "Scope",
    sub: true,
    blocks: [
      { p: "This policy applies to all individuals and organisations engaged in or acting on behalf of STEMEOC, including:" },
      {
        list: [
          "All members of the STEMEOC Board of Directors;",
          "All employees and interns, whether paid or unpaid, full-time or part-time;",
          "All volunteers, both national and international;",
          "All contractors, consultants and external service providers;",
          "All partner organisations and their representatives involved in STEMEOC activities; and",
          "All visitors, sponsors and supporters who engage with children through STEMEOC activities.",
        ],
      },
      {
        p: "This policy applies across all STEMEOC activities and operations, including those conducted on-site, off-site, online or in collaboration with external organisations.",
      },
    ],
  },
  {
    id: "definitions",
    num: "1.5",
    title: "Definitions",
    sub: true,
    blocks: [
      { p: "For the purposes of this Child Protection Policy, the following terms and definitions shall apply:" },
      {
        defs: [
          [
            "Bullying",
            "The misuse of power by an individual or group through deliberate, typically repeated behaviour that causes physical, psychological or emotional harm. Bullying may occur in physical, verbal, social or digital forms.",
          ],
          [
            "Child abuse",
            "Any act or omission that causes, or has the potential to cause, harm to a child. This includes physical abuse, emotional abuse, sexual abuse, neglect, exploitation and bullying.",
          ],
          [
            "Child exploitation",
            "The use of a child for personal, commercial, financial, sexual or other advantage at the expense of the child's rights, safety, dignity or well-being.",
          ],
          ["Child/children", "Any person under the age of 18."],
          [
            "Contact with children",
            "Direct or indirect interaction with children arising from an individual's role, responsibilities or involvement in STEMEOC activities. This includes both incidental and regular contact, whether in person or through digital means.",
          ],
          [
            "Emotional abuse",
            "Behaviour or treatment that causes, or has the potential to cause, harm to a child's emotional or psychological well-being. This may include intimidation, humiliation, rejection, discrimination, threats or persistent criticism.",
          ],
          [
            "Grooming",
            "Behaviour intended to manipulate or establish trust with a child or those responsible for their care for the purpose of facilitating abuse or exploitation.",
          ],
          [
            "Harm",
            "Any adverse effect on a child's physical, psychological, emotional or social well-being, development or dignity, whether caused intentionally or unintentionally.",
          ],
          [
            "Neglect",
            "The failure of an individual responsible for a child's care or supervision to adequately meet the child's essential needs or provide appropriate protection, where they are reasonably able to do so.",
          ],
          [
            "Online grooming",
            "Grooming conducted through digital technologies or online communication platforms for the purpose of facilitating child abuse or exploitation.",
          ],
          [
            "Partner organisation",
            "Any organisation that collaborates with STEMEOC in the planning, delivery, implementation or support of its programmes, projects or activities.",
          ],
          [
            "Physical abuse",
            "The intentional use of physical force against a child that causes, or has the potential to cause, physical harm. This includes corporal punishment.",
          ],
          [
            "Sexual abuse",
            "Any involvement of a child in sexually abusive or exploitative conduct. Sexual abuse may be committed by an adult or another child and may involve contact or non-contact behaviour, including through digital means.",
          ],
          ["STEMEOC", "STEM Education Organization for Cambodia."],
          [
            "STEMEOC activities",
            "All programmes, projects, events, festivals, competitions, workshops, exhibitions, outreach initiatives and other activities organised, facilitated, supported or implemented by STEMEOC, independently or in collaboration with other organisations.",
          ],
          [
            "STEMEOC personnel",
            "All members of the Board of Directors, employees, interns, volunteers, consultants and contractors engaged by STEMEOC, whether paid or unpaid.",
          ],
          [
            "Working with children",
            "Undertaking a role or activity in which interaction with children is a reasonably foreseeable and substantive part of the individual's duties or responsibilities, rather than merely incidental contact.",
          ],
          [
            "Child protection",
            "The measures and actions undertaken to prevent and respond to abuse, neglect, exploitation and other forms of harm against children.",
          ],
          [
            "Child safeguarding",
            "The organisational policies, practices and responsibilities aimed at ensuring that personnel, operations and activities do not expose children to harm.",
          ],
          [
            "Child protection concern",
            "Any observation, disclosure, allegation, suspicion or information indicating that a child has experienced, is experiencing or may be at risk of harm.",
          ],
          [
            "Child sexual abuse material (CSAM)",
            "Any material depicting or documenting the sexual abuse or exploitation of a child, regardless of its format or medium.",
          ],
          [
            "Disclosure",
            "The communication of information by a child or another individual indicating that a child has experienced or may be at risk of abuse, neglect, exploitation or harm.",
          ],
          ["Child-on-child abuse", "Abuse, exploitation or other harmful behaviour committed by one child against another child."],
          [
            "Digital safeguarding",
            "Measures undertaken to protect children from harm arising from the use of digital technologies, online platforms and electronic communications.",
          ],
        ],
      },
    ],
  },
  {
    id: "legislation",
    num: "1.6",
    title: "International Legal and Policy Framework",
    sub: true,
    blocks: [
      {
        p: "STEMEOC's Child Protection Policy is informed by internationally recognised child rights principles and child safeguarding standards. STEMEOC is committed to upholding the principles and relevant provisions of the following international instruments and frameworks:",
      },
      {
        list: [
          "United Nations Convention on the Rights of the Child (1989), to which Cambodia acceded on 15 October 1992.",
          "Optional Protocol to the Convention on the Rights of the Child on the Sale of Children, Child Prostitution and Child Pornography (2000).",
          "United Nations Guidelines for the Alternative Care of Children, adopted by the General Assembly under Resolution A/RES/64/142 on 18 December 2009, where applicable to STEMEOC's activities.",
          "International Child Safeguarding Standards developed by Keeping Children Safe.",
        ],
      },
      {
        p: "STEMEOC is further committed to complying with applicable Cambodian laws and regulations relating to children's rights, protection and welfare.",
      },
    ],
  },
  {
    id: "responsibilities",
    num: "2",
    title: "Responsibilities and Procedures",
    blocks: [],
  },
  {
    id: "recruitment",
    num: "2.1",
    title: "Recruitment Procedures",
    sub: true,
    blocks: [
      {
        p: "STEMEOC recognises its responsibility to promote child-safe practices through effective recruitment, screening and selection procedures. STEMEOC shall not knowingly employ or engage any individual who poses an unacceptable risk to the safety and well-being of children. Child protection considerations shall be incorporated into all stages of the recruitment and selection process, including the advertising of positions, assessment of candidates, appointment and induction of personnel.",
      },
      {
        p: "All STEMEOC recruitment advertisements shall include the following statement: “STEMEOC is committed to safeguarding children and maintaining a child-safe environment. All successful applicants are required to undergo appropriate child-safe recruitment and screening procedures and agree to comply with STEMEOC's Child Protection Policy and Code of Conduct as a condition of their employment or engagement with the organisation.”",
      },
      { p: "The following requirements shall apply during recruitment and screening:" },
      {
        defs: [
          [
            "Identity and eligibility verification",
            "Applicants are required to provide valid documentation verifying their identity, age and, where applicable, relevant qualifications. All employees must be at least 18 years of age, in accordance with STEMEOC's internal recruitment requirements.",
          ],
          [
            "Recruitment interviews",
            "Recruitment interviews shall incorporate child protection considerations. For roles involving contact with children, interviews shall include behavioural and scenario-based questions to assess the applicant's understanding of child protection, professional boundaries and suitability to work with children.",
          ],
          [
            "Reference checks",
            "At least two independent reference checks shall be conducted and documented. Wherever possible, referees should include current or former employers, supervisors or other individuals able to assess the applicant's professional conduct. Family members, spouses and partners shall not be accepted as referees. Referees shall be asked about the applicant's suitability to work with children and whether any child protection concerns, complaints or relevant disciplinary matters have arisen during their previous employment or engagement.",
          ],
          [
            "Disclosure of offences and safeguarding concerns",
            "All STEMEOC personnel are required to disclose relevant criminal charges, convictions, investigations and disciplinary findings relating to child abuse, neglect, exploitation or other conduct that may affect their suitability to work with children, subject to applicable legal requirements. This obligation applies both prior to and throughout their employment or engagement with STEMEOC. Any relevant matters arising during their engagement must be disclosed immediately.",
          ],
          [
            "Criminal record checks",
            "Personnel whose roles involve direct or regular contact with children, positions of trust, or access to sensitive information concerning children shall be required to provide an appropriate and current criminal record check, where legally and practically available. Additional background checks may be required depending on the nature of the role and its associated child protection risks. Where criminal record checks cannot be obtained, alternative screening measures and appropriate safeguards shall be implemented and documented. Unsupervised access to children shall not be permitted while required screening remains incomplete.",
          ],
          [
            "Assessment of suitability",
            "Any concerns or discrepancies identified during the recruitment and screening process shall be assessed and addressed before an appointment is confirmed. STEMEOC reserves the right to decline an applicant where an unacceptable child protection risk has been identified.",
          ],
          [
            "Policy acknowledgement and induction",
            "All successful applicants shall be informed of their obligations under STEMEOC's Child Protection Policy and Code of Conduct. They shall be required to read, understand and sign the relevant documents, including the STEMEOC Policy Commitment Statement, prior to commencing their duties. All newly appointed personnel shall receive appropriate child protection induction and training before undertaking activities involving children.",
          ],
          [
            "Confidentiality and record-keeping",
            "All recruitment and screening information shall be treated confidentially, securely maintained and accessible only to authorised personnel in accordance with applicable legal requirements.",
          ],
        ],
      },
    ],
  },
  {
    id: "training",
    num: "2.2",
    title: "Child Protection Awareness and Training",
    sub: true,
    blocks: [
      {
        p: "STEMEOC recognises its responsibility to ensure that all personnel are aware of, understand and comply with its Child Protection Policy, Code of Conduct and Child Protection Reporting Procedures.",
      },
      {
        p: "All existing personnel shall receive regular child protection awareness and refresher training. Any amendments to the policy or its associated procedures shall be communicated promptly to all relevant personnel.",
      },
      {
        p: "All newly recruited personnel, including volunteers, shall receive child protection awareness training as part of their induction and prior to undertaking activities involving children. Training and awareness sessions shall cover, at a minimum:",
      },
      {
        list: [
          "The principles and requirements of STEMEOC's Child Protection Policy;",
          "Expected standards of behaviour and professional conduct;",
          "The identification of child protection risks and indicators of abuse, neglect and exploitation;",
          "Individual roles and responsibilities in preventing and responding to child protection concerns; and",
          "Procedures for reporting and responding to child protection concerns.",
        ],
      },
      {
        p: "The level and frequency of training shall be appropriate to the nature of each individual's role, responsibilities and degree of contact with children. STEMEOC shall maintain records of participation in child protection training and awareness sessions.",
      },
      {
        p: "The Child Protection Policy shall be publicly available on STEMEOC's website and made accessible to personnel, children, parents, guardians, partner organisations and other relevant stakeholders. Where appropriate, key information shall be communicated in accessible, age-appropriate and locally relevant formats.",
      },
    ],
  },
  {
    id: "review",
    num: "2.3",
    title: "Policy Review and Oversight",
    sub: true,
    blocks: [
      {
        p: "STEMEOC recognises the importance of regularly reviewing its Child Protection Policy, Code of Conduct and associated reporting procedures to ensure their continued relevance, effectiveness and alignment with applicable laws, regulations and recognised child safeguarding standards.",
      },
      {
        p: "A designated member of STEMEOC's Senior Management shall be appointed to oversee the implementation, monitoring and review of this policy. The designated representative shall undertake periodic specialised training to maintain the knowledge and competencies necessary to fulfil their responsibilities, including policy review, risk management, complaint handling and child protection reporting.",
      },
      {
        p: "The Child Protection Policy, Code of Conduct and associated reporting procedures shall be formally reviewed at least once every two years. An earlier review may be undertaken in response to:",
      },
      {
        list: [
          "Changes in applicable laws, regulations or child safeguarding standards;",
          "Significant changes to STEMEOC's organisational structure, activities or operations;",
          "Child protection incidents or concerns that identify gaps in existing policies or procedures; or",
          "Recommendations arising from internal or external assessments.",
        ],
      },
      {
        p: "Any proposed amendments to the policy shall be developed in consultation with the designated representative and relevant personnel. All amendments shall be subject to formal review and approval by the Board of Directors, in consultation with Senior Management.",
      },
      { p: "Approved amendments shall be documented and communicated promptly to all relevant personnel and stakeholders." },
    ],
  },
  {
    id: "conduct",
    num: "2.4",
    title: "Conduct",
    sub: true,
    blocks: [
      {
        p: "All individuals and organisations falling within the scope of this Child Protection Policy have a responsibility to protect children from abuse, neglect, exploitation and other forms of harm. The standards of behaviour set out below constitute STEMEOC's Child Protection Code of Conduct and are mandatory for all individuals to whom this policy applies.",
      },
      {
        p: "STEMEOC respects the personal beliefs, values and private lives of its personnel. However, conduct outside working hours, including online conduct, that compromises the safety or well-being of children, breaches this policy or raises concerns regarding an individual's suitability to work with children may constitute grounds for disciplinary or other appropriate action.",
      },
      {
        p: "All personnel are expected to exercise sound judgement, maintain appropriate professional boundaries and remain aware of the impact of their behaviour on children. The following provisions represent the minimum standards of conduct required by STEMEOC.",
      },
      { h: "Required Conduct" },
      { p: "All STEMEOC personnel shall:" },
      {
        list: [
          "Treat all children with dignity, fairness and respect, regardless of their age, gender, ethnicity, religion, nationality, disability, sexual orientation, socioeconomic background or other status;",
          "Prioritise the safety, well-being and best interests of children in all decisions and activities affecting them;",
          "Maintain appropriate professional boundaries in all interactions with children, both in person and online;",
          "Ensure that interactions with children take place in open, observable and appropriately supervised environments. Wherever reasonably practicable, another authorised adult shall be present when working directly with children;",
          "Use communication technologies, recording devices and social media responsibly and in accordance with this policy;",
          "Communicate with children regarding STEMEOC activities through authorised organisational communication channels;",
          "Respect children's privacy, dignity and personal information, including when taking photographs, recording videos or publishing images. Appropriate consent shall be obtained from the child and their parent or legal guardian;",
          "Comply with applicable national laws and regulations relating to children's rights, protection and welfare;",
          "Take all child protection concerns, complaints, allegations and disclosures seriously, regardless of their source;",
          "Promptly report any suspected or actual child abuse, exploitation, safeguarding concern or breach of this policy in accordance with STEMEOC's Child Protection Reporting Procedures;",
          "Disclose relevant criminal charges, convictions, investigations or disciplinary findings that may affect their suitability to work with children, in accordance with this policy and applicable legal requirements;",
          "Cooperate with authorised child protection assessments, investigations and reporting processes while maintaining appropriate confidentiality; and",
          "Incorporate child protection considerations into the planning, implementation and evaluation of STEMEOC activities, including completing the required child protection risk assessment prior to the commencement of activities.",
        ],
      },
      { h: "Prohibited Conduct" },
      { p: "STEMEOC personnel shall not:" },
      {
        list: [
          "Engage in any form of physical, verbal, emotional or other behaviour towards children that is abusive, discriminatory, intimidating, harassing, degrading, humiliating or otherwise inappropriate;",
          "Engage in any form of sexual abuse, sexual exploitation or inappropriate sexual conduct involving children;",
          "Engage in grooming or online grooming;",
          "Develop relationships with children that constitute an abuse of trust, authority or professional boundaries;",
          "Engage in unnecessary, inappropriate or unauthorised physical contact with children;",
          "Use corporal punishment, physical force or other degrading or harmful disciplinary measures against children, except where minimum reasonable intervention is immediately necessary to prevent serious harm;",
          "Arrange unauthorised private meetings with children or knowingly place themselves in isolated or unobservable situations with children;",
          "Invite unaccompanied children into private residences in connection with their STEMEOC responsibilities. Exceptions shall only be permitted in exceptional circumstances where immediate protective action is necessary, and must be reported promptly;",
          "Share sleeping accommodation with children during STEMEOC trips or overnight activities, except where expressly authorised under an approved safeguarding arrangement;",
          "Use personal communication channels or social media accounts to establish or maintain unauthorised private communication with children participating in STEMEOC activities;",
          "Request or exchange children's personal contact details or social media information for purposes unrelated to authorised STEMEOC activities;",
          "Use digital technologies, communication platforms or recording devices to abuse, exploit, harass or otherwise place children at risk;",
          "Access, possess, produce, distribute or share child sexual abuse material;",
          "Exploit children for labour, financial gain, personal benefit or any other purpose that compromises their rights, education, safety or development;",
          "Photograph, record or distribute images or personal information of children without the required authorisation and consent;",
          "Conceal, disregard or deliberately fail to report child protection concerns or breaches of this policy;",
          "Subject any child or individual who raises a child protection concern in good faith to intimidation, discrimination, retaliation or victimisation; or",
          "Engage in any other conduct that compromises the safety, dignity, rights or well-being of children.",
        ],
      },
      {
        p: "Any suspected breach of this Code of Conduct shall be reported and addressed in accordance with STEMEOC's Child Protection Reporting Procedures. Confirmed breaches may result in disciplinary action, termination of employment or engagement, and referral to the relevant authorities, where appropriate.",
      },
    ],
  },
  {
    id: "images",
    num: "2.5",
    title: "Use of Children's Images and Video Recording",
    sub: true,
    blocks: [
      {
        p: "STEMEOC is committed to ensuring that children are portrayed in a dignified, respectful and appropriate manner across all forms of media and organisational communications. The collection, use, storage and publication of children's images and video recordings shall respect their rights, privacy, safety and well-being.",
      },
      { p: "The following requirements shall apply:" },
      {
        list: [
          "Children shall always be portrayed in a dignified and respectful manner. Images and video recordings must not portray children in a degrading, exploitative, inappropriate or unnecessarily vulnerable manner.",
          "All images, video recordings and accompanying descriptions shall provide an accurate and honest representation of the child, activity and context.",
          "Prior to photographing or filming a child, personnel shall respect relevant cultural traditions, sensitivities and restrictions concerning the capture and reproduction of personal images, provided these are consistent with children's rights and best interests.",
          "Appropriate informed consent shall be obtained from the child's parent or legal guardian, together with the child's age-appropriate assent. Children shall have the right to decline being photographed or filmed without discrimination or disadvantage.",
          "Images, video recordings, file names, captions and associated metadata shall not unnecessarily disclose personal or identifying information that may compromise a child's privacy or safety.",
          "Only authorised personnel, with approval from STEMEOC's Senior Management or designated Child Protection Focal Point, shall be permitted to photograph, film or publish images of children in connection with STEMEOC activities.",
          "Images and video recordings collected during STEMEOC activities shall only be used for authorised organisational purposes, including programme promotion, educational resources, organisational reporting and documentation, consistent with the consent obtained.",
          "Images and video recordings shall only be published through official STEMEOC communication channels or other platforms expressly authorised by STEMEOC. Personnel shall not use such material for personal purposes or publish it on personal social media accounts without appropriate authorisation and consent.",
          "All images and video recordings shall be securely stored, with access restricted to authorised personnel. Unauthorised copying, distribution or transfer to third parties is prohibited.",
          "Requests from children, parents or legal guardians to withdraw consent or remove published images shall be respected and acted upon wherever reasonably practicable.",
          "External photographers, videographers, media representatives and partner organisations shall comply with STEMEOC's child protection requirements when capturing, using or publishing images of children in connection with STEMEOC activities.",
        ],
      },
    ],
  },
  {
    id: "reporting",
    num: "2.6",
    title: "Reporting and Responding to Child Protection Concerns",
    sub: true,
    blocks: [
      {
        p: "STEMEOC is committed to ensuring that all child protection concerns, suspicions, disclosures, allegations and breaches of this policy are taken seriously and responded to promptly, appropriately and confidentially. The safety, well-being and best interests of the child shall be the primary consideration throughout the reporting and response process.",
      },
      { h: "Reporting obligations" },
      {
        p: "All STEMEOC personnel have a mandatory obligation under this policy to report any actual or suspected child abuse, neglect, exploitation, risk of harm or breach of the Child Protection Policy or Code of Conduct.",
      },
      {
        p: "Concerns shall be reported immediately to the designated Child Protection Focal Point or, where appropriate, the Chairperson of the Board of Directors. All concerns must be reported within 24 hours of becoming known or, where exceptional circumstances prevent this, as soon as reasonably practicable.",
      },
      { p: "Where a child is at immediate risk of harm, appropriate protective action and emergency referrals shall be undertaken without delay." },
      {
        p: "Personnel are not required to establish proof of abuse or harm before making a report. Any reasonable suspicion, concern or disclosure shall be sufficient grounds for reporting. Failure to report a known or reasonably suspected child protection concern constitutes a breach of this policy.",
      },
      {
        p: "Where a concern involves the designated Child Protection Focal Point, the report shall be made directly to the Chairperson of the Board of Directors. Where a concern involves the Chairperson, the report shall be directed to another independent member of the Board of Directors. Individuals shall not be involved in the assessment or management of complaints in which they have a conflict of interest.",
      },
      { p: "Internal reporting requirements shall not prevent or delay reporting to relevant external authorities where necessary or legally required." },
      { h: "Receiving a disclosure from a child" },
      {
        p: "Any child who raises a concern or discloses an experience of abuse, neglect, exploitation or harm shall be taken seriously and treated with dignity, sensitivity and respect.",
      },
      { p: "When receiving a disclosure from a child, STEMEOC personnel shall:" },
      {
        list: [
          "Remain calm, listen attentively and allow the child to communicate at their own pace;",
          "Reassure the child that they have done the right thing by speaking up and that they are not to blame;",
          "Avoid expressing disbelief, judgement or blame;",
          "Refrain from asking leading questions, conducting interviews or independently investigating the allegation;",
          "Avoid making promises of absolute confidentiality and explain, in an age-appropriate manner, that information may need to be shared with individuals responsible for protecting them;",
          "Accurately document the disclosure, using the child's own words wherever possible; and",
          "Report the matter immediately in accordance with the procedures established under this policy.",
        ],
      },
      { h: "Immediate protective measures" },
      {
        p: "Upon receiving a child protection concern, STEMEOC shall take appropriate and timely measures to safeguard the child and prevent further harm. Depending on the nature and severity of the concern, these measures may include:",
      },
      {
        list: [
          "Facilitating the child's removal from an unsafe situation where it is safe and lawful to do so;",
          "Arranging access to appropriate medical care, psychological support or other specialist services;",
          "Restricting or suspending the alleged perpetrator's access to children pending further assessment;",
          "Informing the child's parent or legal guardian, provided that doing so does not place the child at further risk; and",
          "Referring the matter to relevant child protection services, law enforcement agencies or other competent authorities, where appropriate or legally required.",
        ],
      },
      {
        p: "Protective measures shall be guided by the best interests of the child and shall not be contingent upon the completion of an investigation.",
      },
      { h: "Assessment and management of child protection concerns" },
      {
        p: "The designated Child Protection Focal Point shall be responsible for receiving, documenting, coordinating and monitoring the response to child protection concerns, in consultation with Senior Management and the Board of Directors, as appropriate.",
      },
      {
        p: "All reported concerns shall be subject to an initial assessment to determine the nature and severity of the concern, any immediate risks to children, and the appropriate course of action.",
      },
      {
        p: "STEMEOC shall undertake internal investigations into alleged breaches of its Child Protection Policy and Code of Conduct where appropriate. Suspected criminal offences shall be referred to the competent authorities in accordance with applicable legal requirements. Internal investigations shall not interfere with or compromise investigations undertaken by external authorities.",
      },
      {
        p: "Any assessment or investigation shall be conducted impartially, confidentially and in accordance with applicable laws and principles of procedural fairness. Depending on the findings and circumstances of the case, appropriate action may include:",
      },
      {
        list: [
          "Additional supervision, training or corrective measures;",
          "Formal disciplinary action;",
          "Suspension or restriction of duties involving contact with children;",
          "Termination of employment, contractual arrangements or volunteer engagement;",
          "Referral to relevant authorities or specialist child protection services; or",
          "Closure of the case where no further action is warranted, with the reasons for closure appropriately documented.",
        ],
      },
      { h: "Confidentiality and record-keeping" },
      {
        p: "All child protection concerns, reports, assessments, decisions and actions taken shall be accurately documented and securely maintained.",
      },
      {
        p: "Information relating to child protection cases shall be shared strictly on a need-to-know basis, subject to applicable legal and reporting obligations. The privacy and dignity of the child and other individuals involved shall be respected throughout the process.",
      },
      { h: "Protection against retaliation" },
      {
        p: "STEMEOC shall not tolerate intimidation, discrimination, victimisation or retaliation against any child or individual who raises a child protection concern, makes a report in good faith or participates in a child protection assessment or investigation.",
      },
      { p: "Any act of retaliation shall constitute a breach of this policy and may result in disciplinary action." },
      { h: "Reporting procedures and accessibility" },
      {
        p: "All STEMEOC personnel shall be informed of the Child Protection Reporting Procedures through induction, training and regular awareness sessions.",
      },
      {
        p: "Reporting mechanisms shall also be made accessible to children, parents, legal guardians, partner organisations and other relevant stakeholders. Children shall be provided with safe, accessible and age-appropriate means of raising concerns.",
      },
      { p: "The STEMEOC Child Protection Reporting Process is detailed in Annex 2 of the full policy." },
    ],
  },
  {
    id: "risk",
    num: "2.7",
    title: "Child Protection Risk Assessment and Management",
    sub: true,
    blocks: [
      {
        p: "STEMEOC recognises that its activities and operations may expose children to potential risks of harm. STEMEOC is committed to proactively identifying, assessing, mitigating and monitoring these risks throughout the planning, implementation and evaluation of its activities.",
      },
      {
        p: "A child protection risk assessment shall form a mandatory part of the planning process for all new and existing STEMEOC activities. The assessment shall include:",
      },
      {
        list: [
          "Identification of potential child protection risks associated with the nature, location and delivery of the activity;",
          "Assessment of the likelihood and severity of each identified risk;",
          "Identification and implementation of appropriate measures to eliminate or minimise risks;",
          "Allocation of responsibilities for implementing and monitoring risk mitigation measures; and",
          "Assessment of any remaining risks following the implementation of mitigation measures.",
        ],
      },
      {
        p: "All child protection risk assessments shall be documented and reviewed by the appropriate authorised personnel prior to the commencement of an activity. Activities presenting unacceptable risks to children shall not proceed until adequate protective measures are in place.",
      },
      {
        p: "Child protection risks shall continue to be monitored throughout the implementation of each activity. Where new or unforeseen risks are identified, appropriate protective measures shall be taken promptly, including modifying, suspending or discontinuing the activity where necessary.",
      },
      {
        p: "Following each STEMEOC activity, opportunities shall be provided for children, parents, personnel and other relevant stakeholders to provide feedback on child protection and safety. Feedback mechanisms shall be accessible, age-appropriate and, where possible, confidential.",
      },
      {
        p: "All relevant feedback shall be reviewed and used to inform improvements to future activities, risk assessments and organisational safeguarding practices. Any feedback indicating a child protection concern shall be addressed in accordance with STEMEOC's Child Protection Reporting Procedures.",
      },
    ],
  },
  {
    id: "breach",
    num: "2.8",
    title: "Breaches and Non-Compliance",
    sub: true,
    blocks: [
      {
        p: "Compliance with STEMEOC's Child Protection Policy and Code of Conduct is mandatory for all individuals and organisations falling within the scope of this policy. These documents establish the minimum standards of conduct required by STEMEOC. All personnel shall formally acknowledge their commitment to these standards by signing the STEMEOC Policy Commitment Statement.",
      },
      {
        p: "Any suspected or alleged breach of this policy or the Code of Conduct shall be reported, assessed and addressed in accordance with STEMEOC's Child Protection Reporting Procedures.",
      },
      {
        p: "Where an individual is subject to a child protection investigation, STEMEOC may implement precautionary measures to protect children and preserve the integrity of the investigation. These measures may include temporary suspension, reassignment of duties or restrictions on contact with children. Such measures shall not constitute a presumption of guilt.",
      },
      {
        p: "Confirmed breaches of this policy or the Code of Conduct may result in disciplinary or other appropriate action, depending on the nature and severity of the breach. Such action may include:",
      },
      {
        list: [
          "Formal warnings;",
          "Mandatory corrective measures, additional training or increased supervision;",
          "Suspension or reassignment of duties;",
          "Termination of employment, volunteer engagement or contractual arrangements;",
          "Termination of partnerships or other organisational relationships; and",
          "Referral to relevant authorities, where appropriate or legally required.",
        ],
      },
      {
        p: "All decisions concerning breaches and non-compliance shall be appropriately documented and made in accordance with applicable laws, organisational procedures and principles of procedural fairness. The safety, well-being and best interests of children shall remain the primary consideration throughout the process.",
      },
    ],
  },
  {
    id: "code-of-conduct",
    num: "3",
    title: "Child Protection Code of Conduct",
    blocks: [
      {
        p: "Every STEMEOC staff member, volunteer and contractor signs the Child Protection Code of Conduct before working with STEMEOC. It repeats the Required and Prohibited Conduct in section 2.4 and the image rules in section 2.5, and ends with a signed declaration of commitment.",
      },
      {
        p: "The signing form, the incident report form (Annex 1), the reporting process (Annex 2) and the risk assessment form (Annex 3) are in the full policy PDF.",
      },
    ],
  },
  {
    id: "revisions",
    num: "4",
    title: "Revision History",
    blocks: [
      {
        defs: [
          ["June 2018 · v1.0", "Original."],
          ["August 2019 · v2.0", "Update to reflect needs and feasible practices (Introduction, Recruitment Procedures, Conduct, Code of Conduct)."],
          ["November 2021 · v3.0", "Updated signatures."],
          ["January 2023 · v3.1", "Updated signatures."],
          ["August 2024 · v3.2", "Updated signatures."],
          [
            "December 2026 · v4.0",
            "Comprehensive revision of the Child Protection Policy, including strengthened safeguarding standards, procedures, organisational responsibilities and accountability mechanisms (all sections and relevant annexes).",
          ],
        ],
      },
    ],
  },
];
