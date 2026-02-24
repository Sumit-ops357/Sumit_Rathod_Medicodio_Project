require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Case = require('./models/Case');
const Document = require('./models/Document');
const Task = require('./models/Task');
const Deadline = require('./models/Deadline');

const seed = async () => {
  await connectDB();

  // Clear existing data
  await Case.deleteMany({});
  await Document.deleteMany({});
  await Task.deleteMany({});
  await Deadline.deleteMany({});
  console.log('🗑️  Cleared existing data');

  // Seed Cases
  const cases = await Case.insertMany([
    { caseNumber: 'CASE-2024-001', title: 'State vs. Johnson', clientName: 'Michael Johnson', type: 'Criminal', status: 'Active', priority: 'High', assignedAttorney: 'Sarah Mitchell', filingDate: new Date('2024-01-15'), hearingDate: new Date('2026-03-10'), description: 'Defense case for DUI charges.' },
    { caseNumber: 'CASE-2024-002', title: 'Parker Estate Settlement', clientName: 'Emily Parker', type: 'Civil', status: 'Pending', priority: 'Medium', assignedAttorney: 'David Chen', filingDate: new Date('2024-02-20'), hearingDate: new Date('2026-04-05'), description: 'Estate settlement dispute between heirs.' },
    { caseNumber: 'CASE-2024-003', title: 'TechCorp Merger Agreement', clientName: 'TechCorp Inc.', type: 'Corporate', status: 'Active', priority: 'High', assignedAttorney: 'Sarah Mitchell', filingDate: new Date('2024-03-01'), hearingDate: new Date('2026-03-25'), description: 'Corporate merger legal documentation and compliance.' },
    { caseNumber: 'CASE-2024-004', title: 'Rodriguez Custody Battle', clientName: 'Maria Rodriguez', type: 'Family', status: 'Active', priority: 'High', assignedAttorney: 'Linda Torres', filingDate: new Date('2024-03-15'), hearingDate: new Date('2026-03-20'), description: 'Child custody dispute requiring urgent attention.' },
    { caseNumber: 'CASE-2024-005', title: 'Kim Visa Appeal', clientName: 'James Kim', type: 'Immigration', status: 'Pending', priority: 'Medium', assignedAttorney: 'David Chen', filingDate: new Date('2024-04-10'), hearingDate: new Date('2026-05-01'), description: 'Work visa denial appeal for H-1B petition.' },
    { caseNumber: 'CASE-2024-006', title: 'Patel Property Dispute', clientName: 'Raj Patel', type: 'Civil', status: 'Closed', priority: 'Low', assignedAttorney: 'Linda Torres', filingDate: new Date('2023-10-05'), hearingDate: new Date('2024-12-10'), description: 'Neighbor boundary encroachment resolved.' },
    { caseNumber: 'CASE-2024-007', title: 'Nguyen Insurance Fraud', clientName: 'Van Nguyen', type: 'Criminal', status: 'Won', priority: 'High', assignedAttorney: 'Sarah Mitchell', filingDate: new Date('2023-09-01'), hearingDate: new Date('2024-11-15'), description: 'Successfully defended insurance fraud accusation.' },
    { caseNumber: 'CASE-2024-008', title: 'BuildRight Contract Breach', clientName: 'BuildRight LLC', type: 'Corporate', status: 'Active', priority: 'Medium', assignedAttorney: 'David Chen', filingDate: new Date('2024-05-20'), hearingDate: new Date('2026-06-10'), description: 'Construction contract breach claim for $2M damages.' },
    { caseNumber: 'CASE-2024-009', title: 'Walker Divorce Proceedings', clientName: 'Claire Walker', type: 'Family', status: 'Pending', priority: 'Medium', assignedAttorney: 'Linda Torres', filingDate: new Date('2024-06-01'), hearingDate: new Date('2026-04-15'), description: 'Uncontested divorce with asset distribution.' },
    { caseNumber: 'CASE-2024-010', title: 'Andersen Work Permit', clientName: 'Lars Andersen', type: 'Immigration', status: 'Lost', priority: 'Low', assignedAttorney: 'David Chen', filingDate: new Date('2023-07-15'), hearingDate: new Date('2024-09-20'), description: 'Work permit appeal was unsuccessful.' },
  ]);
  console.log(`✅ Seeded ${cases.length} cases`);

  // Seed Documents
  const documents = await Document.insertMany([
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Arrest Report - Johnson', type: 'Evidence', status: 'Reviewed', uploadedBy: 'Sarah Mitchell', uploadDate: new Date('2024-01-18'), fileSize: '2.3 MB' },
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Defense Motion to Dismiss', type: 'Motion', status: 'Approved', uploadedBy: 'Sarah Mitchell', uploadDate: new Date('2024-02-01'), fileSize: '1.1 MB' },
    { caseId: cases[1]._id, caseNumber: 'CASE-2024-002', title: 'Parker Will & Testament', type: 'Contract', status: 'Pending', uploadedBy: 'David Chen', uploadDate: new Date('2024-02-22'), fileSize: '890 KB' },
    { caseId: cases[1]._id, caseNumber: 'CASE-2024-002', title: 'Heir Affidavit - Emily Parker', type: 'Affidavit', status: 'Reviewed', uploadedBy: 'David Chen', uploadDate: new Date('2024-03-05'), fileSize: '450 KB' },
    { caseId: cases[2]._id, caseNumber: 'CASE-2024-003', title: 'TechCorp Merger Agreement v1', type: 'Contract', status: 'Pending', uploadedBy: 'Sarah Mitchell', uploadDate: new Date('2024-03-03'), fileSize: '5.6 MB' },
    { caseId: cases[3]._id, caseNumber: 'CASE-2024-004', title: 'Custody Evaluation Report', type: 'Court Order', status: 'Approved', uploadedBy: 'Linda Torres', uploadDate: new Date('2024-03-20'), fileSize: '3.2 MB' },
    { caseId: cases[4]._id, caseNumber: 'CASE-2024-005', title: 'H-1B Denial Letter', type: 'Court Order', status: 'Reviewed', uploadedBy: 'David Chen', uploadDate: new Date('2024-04-12'), fileSize: '780 KB' },
    { caseId: cases[5]._id, caseNumber: 'CASE-2024-006', title: 'Land Survey Document', type: 'Evidence', status: 'Approved', uploadedBy: 'Linda Torres', uploadDate: new Date('2023-10-10'), fileSize: '4.1 MB' },
    { caseId: cases[7]._id, caseNumber: 'CASE-2024-008', title: 'Construction Contract Original', type: 'Contract', status: 'Reviewed', uploadedBy: 'David Chen', uploadDate: new Date('2024-05-22'), fileSize: '2.8 MB' },
    { caseId: cases[8]._id, caseNumber: 'CASE-2024-009', title: 'Divorce Petition Form', type: 'Motion', status: 'Pending', uploadedBy: 'Linda Torres', uploadDate: new Date('2024-06-03'), fileSize: '560 KB' },
    { caseId: cases[2]._id, caseNumber: 'CASE-2024-003', title: 'Due Diligence Report', type: 'Evidence', status: 'Rejected', uploadedBy: 'Sarah Mitchell', uploadDate: new Date('2024-03-15'), fileSize: '8.9 MB' },
    { caseId: cases[6]._id, caseNumber: 'CASE-2024-007', title: 'Acquittal Order', type: 'Court Order', status: 'Approved', uploadedBy: 'Sarah Mitchell', uploadDate: new Date('2024-11-20'), fileSize: '320 KB' },
  ]);
  console.log(`✅ Seeded ${documents.length} documents`);

  // Seed Tasks
  const tasks = await Task.insertMany([
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Review police body cam footage', assignedTo: 'Sarah Mitchell', status: 'Completed', priority: 'High', completionPercentage: 100, dueDate: new Date('2026-02-28'), description: 'Analyze all body camera footage for defense.' },
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Prepare cross-examination questions', assignedTo: 'Sarah Mitchell', status: 'In Progress', priority: 'High', completionPercentage: 65, dueDate: new Date('2026-03-05'), description: 'Draft cross-examination strategy for prosecution witnesses.' },
    { caseId: cases[1]._id, caseNumber: 'CASE-2024-002', title: 'Verify estate asset valuations', assignedTo: 'David Chen', status: 'In Progress', priority: 'Medium', completionPercentage: 40, dueDate: new Date('2026-03-15'), description: 'Obtain independent property appraisals.' },
    { caseId: cases[2]._id, caseNumber: 'CASE-2024-003', title: 'Review merger compliance checklist', assignedTo: 'Sarah Mitchell', status: 'Todo', priority: 'High', completionPercentage: 0, dueDate: new Date('2026-03-20'), description: 'Ensure SEC compliance for corporate merger.' },
    { caseId: cases[3]._id, caseNumber: 'CASE-2024-004', title: 'Compile child welfare evidence', assignedTo: 'Linda Torres', status: 'Completed', priority: 'High', completionPercentage: 100, dueDate: new Date('2026-02-20'), description: 'Gather school records and medical reports.' },
    { caseId: cases[3]._id, caseNumber: 'CASE-2024-004', title: 'Interview character witnesses', assignedTo: 'Linda Torres', status: 'In Progress', priority: 'Medium', completionPercentage: 75, dueDate: new Date('2026-03-10'), description: 'Conduct interviews with 5 character witnesses.' },
    { caseId: cases[4]._id, caseNumber: 'CASE-2024-005', title: 'Draft appeal brief for USCIS', assignedTo: 'David Chen', status: 'In Progress', priority: 'High', completionPercentage: 50, dueDate: new Date('2026-03-01'), description: 'Write comprehensive appeal brief with supporting evidence.' },
    { caseId: cases[7]._id, caseNumber: 'CASE-2024-008', title: 'Calculate damages assessment', assignedTo: 'David Chen', status: 'Todo', priority: 'High', completionPercentage: 0, dueDate: new Date('2026-04-01'), description: 'Work with financial expert to quantify damages.' },
    { caseId: cases[8]._id, caseNumber: 'CASE-2024-009', title: 'Asset distribution agreement draft', assignedTo: 'Linda Torres', status: 'Todo', priority: 'Medium', completionPercentage: 10, dueDate: new Date('2026-04-10'), description: 'Draft equitable distribution of marital assets.' },
    { caseId: cases[2]._id, caseNumber: 'CASE-2024-003', title: 'Shareholder notification letters', assignedTo: 'Sarah Mitchell', status: 'Completed', priority: 'Low', completionPercentage: 100, dueDate: new Date('2026-02-15'), description: 'Send merger announcement to all stakeholders.' },
  ]);
  console.log(`✅ Seeded ${tasks.length} tasks`);

  // Seed Deadlines
  const deadlines = await Deadline.insertMany([
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Trial Hearing - State vs Johnson', type: 'Hearing', dueDate: new Date('2026-03-10'), status: 'Due Soon', notes: 'Courtroom 4B, 9:00 AM. Prepare all exhibits.' },
    { caseId: cases[1]._id, caseNumber: 'CASE-2024-002', title: 'Mediation Filing Deadline', type: 'Filing', dueDate: new Date('2026-03-15'), status: 'Upcoming', notes: 'File mediation documents with Probate Court.' },
    { caseId: cases[2]._id, caseNumber: 'CASE-2024-003', title: 'SEC Merger Disclosure Deadline', type: 'Filing', dueDate: new Date('2026-03-25'), status: 'Upcoming', notes: 'Mandatory SEC Form 8-K filing required.' },
    { caseId: cases[3]._id, caseNumber: 'CASE-2024-004', title: 'Custody Hearing', type: 'Hearing', dueDate: new Date('2026-03-20'), status: 'Due Soon', notes: 'Family Court, Judge Williams presiding.' },
    { caseId: cases[4]._id, caseNumber: 'CASE-2024-005', title: 'USCIS Appeal Response', type: 'Response', dueDate: new Date('2026-03-01'), status: 'Due Soon', notes: 'Final deadline for appeal submission. No extensions possible.' },
    { caseId: cases[7]._id, caseNumber: 'CASE-2024-008', title: 'Discovery Phase Deadline', type: 'Discovery', dueDate: new Date('2026-04-30'), status: 'Upcoming', notes: 'Exchange all discovery documents with opposing counsel.' },
    { caseId: cases[7]._id, caseNumber: 'CASE-2024-008', title: 'Pre-trial Conference', type: 'Hearing', dueDate: new Date('2026-06-05'), status: 'Upcoming', notes: 'Pre-trial settlement conference scheduled.' },
    { caseId: cases[8]._id, caseNumber: 'CASE-2024-009', title: 'Settlement Agreement Deadline', type: 'Settlement', dueDate: new Date('2026-04-15'), status: 'Upcoming', notes: 'Mutual agreement must be finalized by this date.' },
    { caseId: cases[0]._id, caseNumber: 'CASE-2024-001', title: 'Evidence Submission Cutoff', type: 'Filing', dueDate: new Date('2026-02-28'), status: 'Due Soon', notes: 'All physical evidence must be submitted to court registry.' },
    { caseId: cases[3]._id, caseNumber: 'CASE-2024-004', title: 'Psych Evaluation Submission', type: 'Response', dueDate: new Date('2026-03-08'), status: 'Due Soon', notes: 'Court-ordered psychological evaluation results must be filed.' },
  ]);
  console.log(`✅ Seeded ${deadlines.length} deadlines`);

  console.log('\n🎉 Database seeded successfully!');
  mongoose.connection.close();
};

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  mongoose.connection.close();
  process.exit(1);
});
