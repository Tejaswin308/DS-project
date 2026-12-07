import type { Experiment } from '../types/experiment';
import type { Module } from './modulesData';

export interface SubjectTool {
  name: string;
  description: string;
  category: string;
  url: string;
  icon: string;
  badge?: string;
}

export interface SubjectConfig {
  id: 'data-science' | 'cloud-computing';
  name: string;
  shortName: string;
  brandTitle: string;
  brandAccent: string;
  brandSubtitle: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroTitleSuffix: string;
  heroDescription: string;
  accentColor: string;
  basePath: string;
  libraryTitle: string;
  librarySubtitle: string;
  modulesBadge: string;
  modulesDescription: string;
  toolsHeadingAccent: string;
  toolsDescription: string;
  totalWeeks: string;
}

export const SUBJECT_CONFIGS: Record<'data-science' | 'cloud-computing', SubjectConfig> = {
  'data-science': {
    id: 'data-science',
    name: 'DataScience',
    shortName: 'DS LAB',
    brandTitle: 'DS',
    brandAccent: 'LAB',
    brandSubtitle: 'Data Science Laboratory',
    heroBadge: 'Data Science Laboratory · MBU',
    heroTitlePrefix: 'Experiments, ',
    heroTitleAccent: 'Analysis',
    heroTitleSuffix: '& Learning',
    heroDescription:
      'Explore practical Data Science experiments designed for hands-on analytical learning, programming practice and research at Mohan Babu University.',
    accentColor: '#0EA5A8',
    basePath: '/data-science',
    libraryTitle: 'Practical Data Science Experiments',
    librarySubtitle: 'Click any experiment number to open its full details.',
    modulesBadge: 'B.Tech Data Science (22DS102006) • Academic Curriculum',
    modulesDescription:
      'Master theoretical foundations, laboratory experiments, and validated algorithms. Browse complete lecture notes, formulas, and download verified PDF course packs for every module.',
    toolsHeadingAccent: 'Tools & Libraries',
    toolsDescription: 'essential tools, libraries, and platforms used across the DS Lab curriculum at Mohan Babu University.',
    totalWeeks: '28',
  },
  'cloud-computing': {
    id: 'cloud-computing',
    name: 'CloudComputing',
    shortName: 'CLOUD LAB',
    brandTitle: 'CLOUD',
    brandAccent: 'LAB',
    brandSubtitle: 'Cloud Computing Laboratory',
    heroBadge: 'Cloud Computing Laboratory · MBU',
    heroTitlePrefix: 'Cloud, ',
    heroTitleAccent: 'Architecture',
    heroTitleSuffix: '& Deployment',
    heroDescription:
      'Explore practical Cloud Computing experiments designed for virtualization, distributed infrastructure, containerization and cloud deployment at Mohan Babu University.',
    accentColor: '#3B82F6',
    basePath: '/cloud-computing',
    libraryTitle: 'Practical Cloud Computing Experiments',
    librarySubtitle: 'Click any experiment number to open its full details, or add a new lab experiment.',
    modulesBadge: 'B.Tech Cloud Computing • Academic Curriculum',
    modulesDescription:
      'Master cloud service models, virtualization, container orchestration, serverless computing, and cloud security. Browse complete lecture notes and download separate PDF handouts for every module.',
    toolsHeadingAccent: 'Cloud Platforms & Tools',
    toolsDescription: 'essential cloud platforms, orchestration engines, and infrastructure tools used across the Cloud Computing Lab curriculum at Mohan Babu University.',
    totalWeeks: '24',
  },
};

/**
 * Cloud Computing Experiments (experiment data will be provided later).
 * Follow the exact Experiment shape from `src/types/experiment.ts`.
 */
export const cloudDefaultExperiments: Experiment[] = [];

/**
 * Cloud Computing Curriculum Modules — each module has its own dedicated PDF file in /public/pdfs/.
 */
export const cloudModulesData: Module[] = [
  {
    id: 'cc-module-1',
    number: 1,
    title: 'Cloud Computing Fundamentals & Distributed Systems',
    subtitle: 'NIST Characteristics, Deployment Models, Scalability & SLA Metrics',
    description:
      'Introduction to cloud computing paradigms, NIST five essential characteristics, public/private/hybrid/community deployment models, CAP theorem, fault tolerance, and service level agreements.',
    icon: '☁️',
    color: '#3B82F6',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module1_Fundamentals.pdf',
      fileUrl: '/pdfs/Cloud-Module-1-Cloud-Computing-Fundamentals.pdf',
      totalPages: 3,
      fileSize: '3.5 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes covering NIST cloud definition, deployment topologies, horizontal vs vertical scaling, CAP theorem, and availability SLAs.',
    },
    topics: [
      {
        title: 'NIST Five Essential Characteristics',
        description:
          'On-demand self-service, broad network access, multi-tenant resource pooling, rapid elasticity, and measured pay-per-use service.',
        pageReference: 1,
      },
      {
        title: 'Cloud Deployment Models',
        description:
          'Comparing Public, Private, Hybrid, and Community cloud architectures across cost, governance, and compliance.',
        pageReference: 2,
      },
      {
        title: 'Horizontal vs Vertical Scaling',
        description:
          'Scaling out stateless compute nodes behind load balancers vs scaling up single-node CPU and memory capacity.',
        pageReference: 2,
      },
      {
        title: 'Distributed Systems & Availability SLAs',
        description:
          'CAP theorem trade-offs, fault tolerance via Multi-AZ replication, and measuring 99.9% vs 99.99% uptime.',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Explain the five NIST essential characteristics of cloud computing',
      'Select appropriate Public, Private, or Hybrid deployment models for enterprise workloads',
      'Analyze horizontal elasticity vs vertical scaling and evaluate SLA availability targets',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'Definition & NIST Five Essential Characteristics',
        sectionCode: 'Section 1.1',
        content: [
          'Cloud computing enables ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications, and services) that can be rapidly provisioned with minimal management effort.',
          'The National Institute of Standards and Technology (NIST) defines five essential characteristics that distinguish true cloud platforms from traditional hosting.',
        ],
        keyPoints: [
          'On-Demand Self-Service: Provision compute and storage automatically without human intervention.',
          'Broad Network Access: Accessible over standard protocols from laptops, phones, and thin clients.',
          'Resource Pooling & Rapid Elasticity: Multi-tenant dynamic pooling that scales outward and inward automatically.',
          'Measured Service: Granular metering and billing per compute-second, GB stored, or API invocation.',
        ],
      },
      {
        pageNumber: 2,
        title: 'Cloud Deployment Models & Scalability',
        sectionCode: 'Section 1.2',
        content: [
          'Organizations choose between Public, Private, Hybrid, and Community cloud deployments based on regulatory, latency, and CapEx/OpEx requirements.',
          'Elastic cloud architectures prioritize horizontal scaling (adding stateless worker nodes) over vertical scaling (upgrading a single server).',
        ],
        tableData: {
          caption: 'Table 1.1: Cloud Deployment Model Comparison',
          headers: ['Model', 'Ownership', 'Primary Advantage', 'Typical Use Case'],
          rows: [
            ['Public Cloud', 'Cloud Provider', 'Zero CapEx & massive scale', 'Web apps, SaaS, AI training'],
            ['Private Cloud', 'Single Organization', 'Full control & isolation', 'Banking, defense workloads'],
            ['Hybrid Cloud', 'Shared / Federated', 'Bursting + on-prem compliance', 'Enterprise data + cloud burst'],
            ['Community Cloud', 'Consortium', 'Shared compliance standards', 'Healthcare & research grids'],
          ],
        },
      },
      {
        pageNumber: 3,
        title: 'Distributed Systems Foundations & SLA Metrics',
        sectionCode: 'Section 1.3',
        content: [
          'Distributed cloud systems balance Consistency, Availability, and Partition Tolerance (CAP Theorem) across geographically distributed Availability Zones (AZs).',
          'Service Level Agreements (SLAs) quantify guaranteed uptime using "nines" availability benchmarks.',
        ],
        formulas: [
          {
            name: 'Service Availability Percentage',
            formula: 'Availability (%) = ((Total Time - Downtime) / Total Time) × 100',
            where: [
              '99.9% (Three Nines) ≈ 8.76 hours downtime/year',
              '99.99% (Four Nines) ≈ 52.56 minutes downtime/year',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'cc-module-2',
    number: 2,
    title: 'Virtualization, Hypervisors & Resource Abstraction',
    subtitle: 'Type-1 & Type-2 Hypervisors, VM Lifecycle, Live Migration & Auto-Scaling',
    description:
      'Deep dive into hardware abstraction, bare-metal vs hosted hypervisors, full vs paravirtualization, live memory migration, and automated compute provisioning.',
    icon: '🖥️',
    color: '#0EA5A8',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module2_Virtualization.pdf',
      fileUrl: '/pdfs/Cloud-Module-2-Virtualization-And-Hypervisors.pdf',
      totalPages: 3,
      fileSize: '3.3 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes covering hypervisor architectures, CPU/memory virtualization, live VM migration, and compute auto-scaling policies.',
    },
    topics: [
      {
        title: 'Virtualization Architecture & Benefits',
        description:
          'Server consolidation, workload isolation, hardware independence, and rapid VM snapshot provisioning.',
        pageReference: 1,
      },
      {
        title: 'Type-1 vs Type-2 Hypervisors',
        description:
          'Comparing bare-metal hypervisors (KVM, ESXi, Hyper-V) with hosted hypervisors (VirtualBox, VMware Workstation).',
        pageReference: 2,
      },
      {
        title: 'Full vs Paravirtualization & OS Virtualization',
        description:
          'Hardware-assisted VT-x/AMD-V instructions, hypercalls, and kernel-level isolation via namespaces and cgroups.',
        pageReference: 2,
      },
      {
        title: 'VM Live Migration & Auto-Scaling',
        description:
          'Pre-copy dirty memory iteration for zero-downtime host maintenance and target-tracking compute auto-scaling.',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Differentiate Type-1 bare-metal and Type-2 hosted hypervisors in production data centers',
      'Explain full virtualization, paravirtualization, and OS-level container virtualization',
      'Describe VM lifecycle states, live migration, and auto-scaling trigger rules',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'Virtualization Architecture & Benefits',
        sectionCode: 'Section 2.1',
        content: [
          'Virtualization decouples operating systems and applications from underlying physical servers through a Virtual Machine Monitor (VMM) or hypervisor.',
          'By multiplexing physical CPU, RAM, disk, and NICs across isolated guest VMs, cloud providers maximize hardware utilization.',
        ],
        keyPoints: [
          'Server Consolidation: Run multiple diverse OS workloads on one physical server.',
          'Fault & Security Isolation: Guest crashes remain contained within VM boundaries.',
          'Portable Snapshots: Capture full memory and disk state for instant cloning or rollback.',
        ],
      },
      {
        pageNumber: 2,
        title: 'Type-1 (Bare-Metal) vs Type-2 (Hosted) Hypervisors',
        sectionCode: 'Section 2.2',
        content: [
          'Type-1 hypervisors run directly on physical hardware (KVM, VMware ESXi, Microsoft Hyper-V) for near-native throughput and are the backbone of public clouds.',
          'Type-2 hypervisors run atop a host OS (VirtualBox, VMware Workstation) and are primarily used for local development and testing.',
        ],
        tableData: {
          caption: 'Table 2.1: Hypervisor Comparison',
          headers: ['Attribute', 'Type-1 (Bare-Metal)', 'Type-2 (Hosted)'],
          rows: [
            ['Execution Layer', 'Directly on physical hardware', 'On top of a Host OS'],
            ['Performance Overhead', 'Minimal (near-native)', 'Higher due to Host OS scheduling'],
            ['Examples', 'KVM, ESXi, Hyper-V, Xen', 'VirtualBox, VMware Workstation'],
            ['Primary Use', 'Cloud data centers & enterprise', 'Desktop labs & local testing'],
          ],
        },
      },
      {
        pageNumber: 3,
        title: 'VM Lifecycle, Live Migration & Auto-Scaling',
        sectionCode: 'Section 2.3',
        content: [
          'Pre-copy live migration iteratively copies VM memory pages to a destination host while the VM continues running, keeping final cutover downtime under a second.',
          'Cloud Auto-Scaling Groups adjust instance counts dynamically using target-tracking policies (e.g., maintain 60% average CPU utilization).',
        ],
        keyPoints: [
          'VM States: Provisioning -> Running -> Suspended -> Snapshotted -> Migrated -> Terminated.',
          'Scale-Out & Scale-In cooldown periods prevent metric oscillation.',
        ],
      },
    ],
  },
  {
    id: 'cc-module-3',
    number: 3,
    title: 'Cloud Service Models & Reference Architecture',
    subtitle: 'IaaS, PaaS, SaaS, Shared Responsibility & Microservices Patterns',
    description:
      'Architectural comparison of IaaS, PaaS, and SaaS, the cloud Shared Responsibility Model, multi-tenancy isolation, load balancing, and resilient microservices.',
    icon: '🏗️',
    color: '#6366F1',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module3_Service_Models.pdf',
      fileUrl: '/pdfs/Cloud-Module-3-Cloud-Service-Models-And-Architecture.pdf',
      totalPages: 3,
      fileSize: '3.1 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes on IaaS/PaaS/SaaS abstraction layers, shared security responsibility, multi-tenancy, and Layer 4/7 load balancing.',
    },
    topics: [
      {
        title: 'IaaS, PaaS & SaaS Deep Dive',
        description:
          'Comparing control vs operational simplicity across Amazon EC2, Google App Engine, and SaaS platforms.',
        pageReference: 1,
      },
      {
        title: 'Shared Responsibility Model',
        description:
          'Security OF the cloud (provider facilities & hardware) vs security IN the cloud (IAM, OS patches, encryption, data).',
        pageReference: 2,
      },
      {
        title: 'Multi-Tenancy & Noisy Neighbor Control',
        description:
          'Logical tenant isolation via VPCs, namespaces, quotas, and rate limiting.',
        pageReference: 2,
      },
      {
        title: 'Load Balancing & Resilient Microservices',
        description:
          'Layer 4 TCP vs Layer 7 HTTP/HTTPS load balancers, health checks, circuit breakers, and exponential backoff.',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Select between IaaS, PaaS, and SaaS based on team control and maintenance trade-offs',
      'Map provider vs customer obligations under the Shared Responsibility Model',
      'Design highly available multi-tier applications with load balancers and health probes',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'IaaS, PaaS & SaaS Service Models',
        sectionCode: 'Section 3.1',
        content: [
          'Infrastructure as a Service (IaaS) exposes virtualized compute, block volumes, and networks while leaving OS patching and runtime setup to the customer.',
          'Platform as a Service (PaaS) abstracts OS and middleware management so developers deploy application code directly; Software as a Service (SaaS) delivers complete applications over the web.',
        ],
        keyPoints: [
          'IaaS Examples: AWS EC2, Azure Virtual Machines, Google Compute Engine.',
          'PaaS Examples: Google App Engine, Azure App Service, AWS Elastic Beanstalk.',
          'SaaS Examples: Google Workspace, Microsoft 365, Salesforce.',
        ],
      },
      {
        pageNumber: 2,
        title: 'Shared Responsibility Model & Multi-Tenancy',
        sectionCode: 'Section 3.2',
        content: [
          'Cloud security is a joint contract: the cloud provider secures physical data centers, networking, and hypervisors ("Security OF the Cloud"), while the customer secures identities, data, and configurations ("Security IN the Cloud").',
          'Multi-tenant services enforce strict tenant boundaries and rate-limit noisy neighbors.',
        ],
      },
      {
        pageNumber: 3,
        title: 'Load Balancing, Fault Tolerance & Microservices',
        sectionCode: 'Section 3.3',
        content: [
          'Layer 4 load balancers route packets by IP/port with ultra-low latency, while Layer 7 Application Load Balancers inspect HTTP headers, paths, and TLS certificates.',
          'Resilient cloud microservices pair active health checks with circuit breakers and retries with exponential backoff.',
        ],
      },
    ],
  },
  {
    id: 'cc-module-4',
    number: 4,
    title: 'Cloud Storage, Databases & Virtual Networking',
    subtitle: 'Object/Block/File Storage, VPC Subnets, DNS, CDN & Cloud Databases',
    description:
      'Storage architectures (S3/Blob, EBS, EFS), software-defined networking with VPC CIDR blocks, public vs private subnets, security groups, CDN edge caching, and managed databases.',
    icon: '🌐',
    color: '#0891B2',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module4_Storage_Networking.pdf',
      fileUrl: '/pdfs/Cloud-Module-4-Cloud-Storage-And-Networking.pdf',
      totalPages: 3,
      fileSize: '3.1 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes covering Object/Block/File storage trade-offs, VPC routing, NAT gateways, DNS, CDN, and managed SQL/NoSQL databases.',
    },
    topics: [
      {
        title: 'Object, Block & File Storage Systems',
        description:
          'HTTP REST object stores (S3), low-latency VM block disks (EBS), and shared POSIX NFS file systems (EFS).',
        pageReference: 1,
      },
      {
        title: 'Virtual Private Cloud (VPC) & Subnets',
        description:
          'CIDR addressing, public vs private subnets, Internet Gateways, NAT Gateways, and stateful Security Groups.',
        pageReference: 2,
      },
      {
        title: 'Cloud DNS & Content Delivery Networks',
        description:
          'Latency-based DNS routing and edge PoP caching for global static and API acceleration.',
        pageReference: 3,
      },
      {
        title: 'Managed Cloud Databases (SQL & NoSQL)',
        description:
          'Multi-AZ relational databases (RDS/Cloud SQL) vs globally scalable NoSQL engines (DynamoDB/Firestore).',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Choose between Object, Block, and File storage for durability, IOPS, and sharing needs',
      'Design a segmented VPC with public web subnets and isolated private database subnets',
      'Architect global content delivery with DNS routing, CDNs, and managed databases',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'Cloud Storage Paradigms: Object, Block & File',
        sectionCode: 'Section 4.1',
        content: [
          'Object storage (Amazon S3, Azure Blob, GCS) stores immutable objects via HTTP APIs with 99.999999999% (11 nines) durability.',
          'Block storage (EBS) provides high-IOPS raw volumes attached to VMs, while File storage (EFS) provides shared NFS mounts across multiple instances.',
        ],
      },
      {
        pageNumber: 2,
        title: 'Virtual Private Cloud (VPC), Subnets & Routing',
        sectionCode: 'Section 4.2',
        content: [
          'A VPC defines an isolated software-defined network (e.g., 10.0.0.0/16) partitioned into public and private subnets across Availability Zones.',
          'Public instances receive traffic via an Internet Gateway, whereas private backend instances reach outbound updates safely through a NAT Gateway.',
        ],
        keyPoints: [
          'Security Groups act as stateful instance-level virtual firewalls.',
          'Network ACLs act as stateless subnet-level allow/deny rule lists.',
        ],
      },
      {
        pageNumber: 3,
        title: 'Cloud DNS, CDN & Managed Databases',
        sectionCode: 'Section 4.3',
        content: [
          'Content Delivery Networks cache static and media assets at edge locations close to end users, cutting origin load and latency.',
          'Managed relational databases automate snapshots, patching, and Multi-AZ failover, while NoSQL databases deliver single-digit millisecond reads at scale.',
        ],
      },
    ],
  },
  {
    id: 'cc-module-5',
    number: 5,
    title: 'Containers, Kubernetes & Serverless Computing',
    subtitle: 'Docker Images, Kubernetes Orchestration & Function-as-a-Service (FaaS)',
    description:
      'OS-level containerization with Docker, Dockerfile best practices, Kubernetes control plane and workload primitives (Pods, Deployments, Services, HPA), and event-driven serverless functions.',
    icon: '🐳',
    color: '#7C3AED',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module5_Containers_Serverless.pdf',
      fileUrl: '/pdfs/Cloud-Module-5-Containers-Kubernetes-And-Serverless.pdf',
      totalPages: 3,
      fileSize: '3.2 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes on Docker container architecture, Kubernetes Pods/Services/Deployments, and event-driven Serverless FaaS workflows.',
    },
    topics: [
      {
        title: 'Containerization & Docker Architecture',
        description:
          'Linux namespaces, cgroups, layered union filesystems, Dockerfiles, and container registries.',
        pageReference: 1,
      },
      {
        title: 'Kubernetes Control Plane & Worker Nodes',
        description:
          'kube-apiserver, etcd, scheduler, controller-manager, kubelet, and kube-proxy responsibilities.',
        pageReference: 2,
      },
      {
        title: 'Kubernetes Pods, Deployments & Services',
        description:
          'Declarative YAML manifests, rolling updates, ClusterIP/LoadBalancer services, and Horizontal Pod Autoscaling.',
        pageReference: 2,
      },
      {
        title: 'Serverless Computing (FaaS)',
        description:
          'Event triggers, zero-server scaling, per-invocation billing, and managing cold starts.',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Containerize applications with multi-stage Dockerfiles and minimal base images',
      'Explain Kubernetes scheduling, self-healing Deployments, and Service discovery',
      'Design event-driven Serverless architectures using FaaS triggers and API gateways',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'Containerization & Docker Architecture',
        sectionCode: 'Section 5.1',
        content: [
          'Unlike VMs that virtualize full hardware and guest kernels, containers share the host Linux kernel and isolate processes using Namespaces and resource quotas via cgroups.',
          'Dockerfiles define reproducible layered images pushed to registries for consistent execution from laptop to cloud.',
        ],
        codeSnippet: {
          language: 'Dockerfile',
          description: 'Minimal production container image definition',
          code: `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 8080\nCMD ["node", "server.js"]`,
        },
      },
      {
        pageNumber: 2,
        title: 'Kubernetes Orchestration & Core Objects',
        sectionCode: 'Section 5.2',
        content: [
          'Kubernetes automates deployment, scaling, and recovery of containerized workloads across clusters of worker nodes.',
          'Deployments maintain desired ReplicaSet counts, Services provide stable DNS/VIP endpoints, and the Horizontal Pod Autoscaler scales replicas dynamically.',
        ],
      },
      {
        pageNumber: 3,
        title: 'Serverless Computing (FaaS) & Event-Driven Apps',
        sectionCode: 'Section 5.3',
        content: [
          'Function as a Service (AWS Lambda, Azure Functions, Cloud Functions) runs stateless handlers in response to HTTP requests, queue messages, or storage uploads.',
          'You pay strictly for execution duration and memory allocated, with automatic scale-to-zero when idle.',
        ],
      },
    ],
  },
  {
    id: 'cc-module-6',
    number: 6,
    title: 'Cloud Security, IAM, DevOps & Production Deployment',
    subtitle: 'Zero-Trust IAM, Encryption/KMS, Terraform IaC, CI/CD & Observability',
    description:
      'Identity & Access Management (IAM), least-privilege policies, KMS encryption, Infrastructure as Code (Terraform), automated CI/CD pipelines, observability (metrics/logs/traces), and Cloud FinOps.',
    icon: '🔐',
    color: '#059669',
    duration: '4 Weeks',
    experiments: 2,
    pdfInfo: {
      fileName: 'Cloud_Module6_Security_DevOps.pdf',
      fileUrl: '/pdfs/Cloud-Module-6-Cloud-Security-DevOps-And-Deployment.pdf',
      totalPages: 3,
      fileSize: '3.2 KB',
      subjectCode: 'CLOUD COMPUTING',
      academicYear: 'B.Tech Cloud Computing Curriculum',
      description:
        'Lecture notes covering IAM least privilege, AES-256/TLS encryption, Terraform IaC, Blue/Green CI/CD, and cloud observability.',
    },
    topics: [
      {
        title: 'Identity & Access Management (IAM)',
        description:
          'Users, roles, STS temporary tokens, MFA, and least-privilege JSON permission policies.',
        pageReference: 1,
      },
      {
        title: 'Encryption at Rest & In Transit (KMS & TLS)',
        description:
          'Envelope encryption with Key Management Service (AES-256) and TLS 1.3 transport security.',
        pageReference: 1,
      },
      {
        title: 'Infrastructure as Code (IaC) & CI/CD',
        description:
          'Declarative Terraform state management and automated Blue/Green and Canary release pipelines.',
        pageReference: 2,
      },
      {
        title: 'Observability & Cloud FinOps',
        description:
          'Metrics, centralized logs, distributed tracing, instance right-sizing, and cost governance.',
        pageReference: 3,
      },
    ],
    outcomes: [
      'Author least-privilege IAM roles and enforce encryption at rest and in transit',
      'Provision reproducible cloud environments using Infrastructure as Code (Terraform)',
      'Monitor production health using metrics, logs, traces, and FinOps cost controls',
    ],
    pdfPages: [
      {
        pageNumber: 1,
        title: 'Identity & Access Management (IAM) & Encryption',
        sectionCode: 'Section 6.1',
        content: [
          'Zero-trust cloud security enforces the Principle of Least Privilege: every identity receives only the exact permissions required for its task.',
          'Sensitive data is encrypted at rest using KMS-managed AES-256 keys and in transit using TLS 1.3.',
        ],
      },
      {
        pageNumber: 2,
        title: 'Infrastructure as Code (IaC) & CI/CD Pipelines',
        sectionCode: 'Section 6.2',
        content: [
          'Infrastructure as Code tools like Terraform and CloudFormation treat VPCs, clusters, and databases as version-controlled code, eliminating manual configuration drift.',
          'CI/CD pipelines automate build, container vulnerability scanning, staging verification, and Blue/Green or Canary rollouts.',
        ],
      },
      {
        pageNumber: 3,
        title: 'Cloud Observability, FinOps & Governance',
        sectionCode: 'Section 6.3',
        content: [
          'Production reliability relies on three observability pillars: Metrics (time-series health), Logs (structured events), and Distributed Traces (end-to-end request latency).',
          'Cloud FinOps aligns engineering and finance teams via tagging, budgets, right-sizing, and spot capacity.',
        ],
      },
    ],
  },
];

/**
 * Cloud Computing Tools & Platforms (data will be provided later).
 */
export const cloudToolsData: SubjectTool[] = [];
