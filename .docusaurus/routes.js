import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'b2f'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/blog/authors/all-sebastien-lorber-articles', '4a1'),
    exact: true
  },
  {
    path: '/blog/authors/yangshun',
    component: ComponentCreator('/blog/authors/yangshun', 'a68'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '89a'),
    exact: true
  },
  {
    path: '/blog/long-blog-post',
    component: ComponentCreator('/blog/long-blog-post', '9ad'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '704'),
    exact: true
  },
  {
    path: '/blog/tags/facebook',
    component: ComponentCreator('/blog/tags/facebook', '858'),
    exact: true
  },
  {
    path: '/blog/tags/hello',
    component: ComponentCreator('/blog/tags/hello', '299'),
    exact: true
  },
  {
    path: '/blog/tags/hola',
    component: ComponentCreator('/blog/tags/hola', '00d'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd2b'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '822'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', 'c1b'),
    routes: [
      {
        path: '/docs/1.0.0.0',
        component: ComponentCreator('/docs/1.0.0.0', '3e5'),
        routes: [
          {
            path: '/docs/1.0.0.0',
            component: ComponentCreator('/docs/1.0.0.0', 'ba3'),
            routes: [
              {
                path: '/docs/1.0.0.0/category/account-centre',
                component: ComponentCreator('/docs/1.0.0.0/category/account-centre', '0b4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/autoscale',
                component: ComponentCreator('/docs/1.0.0.0/category/autoscale', 'd93'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/block-volumes',
                component: ComponentCreator('/docs/1.0.0.0/category/block-volumes', '6f1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/cloud-assure-services',
                component: ComponentCreator('/docs/1.0.0.0/category/cloud-assure-services', '080'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/category/compute',
                component: ComponentCreator('/docs/1.0.0.0/category/compute', '36a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/l2-networks',
                component: ComponentCreator('/docs/1.0.0.0/category/l2-networks', '04f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/load-balancer-instances',
                component: ComponentCreator('/docs/1.0.0.0/category/load-balancer-instances', '109'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/managed-kubernetes',
                component: ComponentCreator('/docs/1.0.0.0/category/managed-kubernetes', 'baf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/managed-solutions',
                component: ComponentCreator('/docs/1.0.0.0/category/managed-solutions', 'ec4'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/category/nat-gateways',
                component: ComponentCreator('/docs/1.0.0.0/category/nat-gateways', '8c5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/network-and-security',
                component: ComponentCreator('/docs/1.0.0.0/category/network-and-security', '150'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/object-storage-buckets',
                component: ComponentCreator('/docs/1.0.0.0/category/object-storage-buckets', '9f4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/other-linux-instances',
                component: ComponentCreator('/docs/1.0.0.0/category/other-linux-instances', '772'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/other-services',
                component: ComponentCreator('/docs/1.0.0.0/category/other-services', '654'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/other-services-1',
                component: ComponentCreator('/docs/1.0.0.0/category/other-services-1', 'f1b'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/category/rhel-instances',
                component: ComponentCreator('/docs/1.0.0.0/category/rhel-instances', '1c9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/storage',
                component: ComponentCreator('/docs/1.0.0.0/category/storage', '811'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/storage-as-a-service',
                component: ComponentCreator('/docs/1.0.0.0/category/storage-as-a-service', '2dd'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/category/tools-and-utilities',
                component: ComponentCreator('/docs/1.0.0.0/category/tools-and-utilities', '93e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/virtual-firewalls',
                component: ComponentCreator('/docs/1.0.0.0/category/virtual-firewalls', '8c3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/virtual-private-clouds',
                component: ComponentCreator('/docs/1.0.0.0/category/virtual-private-clouds', 'ac6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/category/windows-instances',
                component: ComponentCreator('/docs/1.0.0.0/category/windows-instances', 'd1b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/FAQs/',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/', 'b08'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/ManagedSolutions/ManagedDatabases',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/ManagedSolutions/ManagedDatabases', '27a'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/ManagedSolutions/ResiliencyAssuranceService',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/ManagedSolutions/ResiliencyAssuranceService', '819'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory', '1cc'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/CloudAssure',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/CloudAssure', 'b07'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/MigrationAssist',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/MigrationAssist', 'fff'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/ProfessionalService',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/CloudAssureServices/ProfessionalService', 'ac8'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/StorageasaService/File Storage',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/StorageasaService/File Storage', '570'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/FAQs/Other Services/StorageasaService/ObjectStorage',
                component: ComponentCreator('/docs/1.0.0.0/FAQs/Other Services/StorageasaService/ObjectStorage', '002'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/DifferenceBetweenL2NetworksandVPC',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/DifferenceBetweenL2NetworksandVPC', '744'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/IPv4Networking',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/IPv4Networking', 'ac1'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/WhatisaVirtualFirewallintheCloud',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/WhatisaVirtualFirewallintheCloud', '495'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/WhatisaVPC',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/WhatisaVPC', 'f0c'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/WhatisInstances',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/WhatisInstances', '530'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/WhatisIPAddressSubnetTierandCIDR',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/WhatisIPAddressSubnetTierandCIDR', '8f3'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/Knowledgebase/WorkingwithVPNConnectionsinaVPC',
                component: ComponentCreator('/docs/1.0.0.0/Knowledgebase/WorkingwithVPNConnectionsinaVPC', '214'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/1.0.0.0/ReleaseNotes/',
                component: ComponentCreator('/docs/1.0.0.0/ReleaseNotes/', 'd73'),
                exact: true,
                sidebar: "sidebar4"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/AccountProfile',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/AccountProfile', '978'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/AddingCreditPoints',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/AddingCreditPoints', 'c23'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/SubscriptionsandServices',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/SubscriptionsandServices', 'c50'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/UnbilledCharges',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/UnbilledCharges', 'd91'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/UsageFeed',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/UsageFeed', 'f44'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AccountCentre/ViewingServiceBalanceDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AccountCentre/ViewingServiceBalanceDetails', 'a66'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/AddingTeamMembers',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/AddingTeamMembers', '6c4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups', '829'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/Autoscale/Modifying Configurations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/Autoscale/Modifying Configurations', 'f41'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups', '8a0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine', '36d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard', 'eb4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD', '89a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster', '47f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster', '45c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana', '3fe'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard', '690'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations', 'bc4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules', 'f40'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters', '435'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster', 'd02'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails', 'd78'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters', 'e55'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance', '349'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances', 'cb0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts', '1b3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints', 'd7c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations', 'fc1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks', '058'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ManagingVolume', '14b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances', 'c0f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances', '2ac'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs', '84a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances', 'dac'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation', 'c11'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance', 'eaa'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/CreatingRHELInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/CreatingRHELInstances', '562'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingAlerts',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingAlerts', '3ad'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints', '733'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingNetworks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingNetworks', '8de'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations', 'ea7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ManagingVolume', 'dfd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances', '042'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances', '386'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingGraphs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingGraphs', 'e93'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingRHELInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingRHELInstances', '381'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/RHELInstances/ViewingUtilisation', '10e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances', '7f7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points', '243'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingAlerts',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingAlerts', '87f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingNetworks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingNetworks', 'c4c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingVolume', 'eda'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations', '838'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances', '568'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances', '69f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingGraphs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingGraphs', 'bac'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingUtilisation', '2e6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances', '569'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/GettingStartedonYntraaCloud',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/GettingStartedonYntraaCloud', '936'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/intro',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/intro', 'b65'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks', '1db'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations', '61f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks', 'bf0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel', 'da6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance', '051'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint', '32f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations', '871'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks', '799'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance', '8cb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails', '9b9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances', 'a27'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses', '1dc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations', 'ec8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway', '37c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails', 'cd3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances', '072'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways', '492'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall', 'd71'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts', 'db3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations', 'fa7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints', '7a6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume', '453'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement', 'b7d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall', 'a39'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs', 'aff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation', '6f3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails', 'b34'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls', '613'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules', '047'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC', 'ca2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers', '505'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList', '0eb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances', 'b57'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations', '464'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC', '098'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails', 'b58'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs', '121'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Other Services/ServicesOffered',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Other Services/ServicesOffered', 'f7a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Other Services/SubscribingtoaService',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Other Services/SubscribingtoaService', 'f99'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/SigningIn',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/SigningIn', 'df2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/SigningUp',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/SigningUp', '9b8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingDataDisk',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingDataDisk', '2f0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume', 'd62'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules', 'bff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ManagingOperations',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ManagingOperations', '3bc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume', '3a6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails', '79f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes', '375'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket', '9a5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage', 'cc4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket', '637'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList', '71a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket', 'c92'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails', 'c3b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/SystemRequirements',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/SystemRequirements', 'bfd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/ToolsandUtilities/AddingVPNGateways',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/ToolsandUtilities/AddingVPNGateways', '241'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages', 'dca'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints', '206'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs',
                component: ComponentCreator('/docs/1.0.0.0/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs', '6c8'),
                exact: true,
                sidebar: "sidebar1"
              }
            ]
          }
        ]
      },
      {
        path: '/docs/next',
        component: ComponentCreator('/docs/next', 'ebf'),
        routes: [
          {
            path: '/docs/next',
            component: ComponentCreator('/docs/next', 'dde'),
            routes: [
              {
                path: '/docs/next/category/account-centre',
                component: ComponentCreator('/docs/next/category/account-centre', 'c30'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/autoscale',
                component: ComponentCreator('/docs/next/category/autoscale', 'a49'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/block-volumes',
                component: ComponentCreator('/docs/next/category/block-volumes', '568'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/cloud-assure-services',
                component: ComponentCreator('/docs/next/category/cloud-assure-services', '851'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/category/compute',
                component: ComponentCreator('/docs/next/category/compute', 'a77'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/l2-networks',
                component: ComponentCreator('/docs/next/category/l2-networks', '175'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/load-balancer-instances',
                component: ComponentCreator('/docs/next/category/load-balancer-instances', '0ec'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/managed-kubernetes',
                component: ComponentCreator('/docs/next/category/managed-kubernetes', '2b8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/managed-solutions',
                component: ComponentCreator('/docs/next/category/managed-solutions', '505'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/category/nat-gateways',
                component: ComponentCreator('/docs/next/category/nat-gateways', '0e0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/network-and-security',
                component: ComponentCreator('/docs/next/category/network-and-security', '422'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/object-storage-buckets',
                component: ComponentCreator('/docs/next/category/object-storage-buckets', 'f6b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/other-linux-instances',
                component: ComponentCreator('/docs/next/category/other-linux-instances', 'b24'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/other-services',
                component: ComponentCreator('/docs/next/category/other-services', 'b0f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/other-services-1',
                component: ComponentCreator('/docs/next/category/other-services-1', 'f3c'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/category/rhel-instances',
                component: ComponentCreator('/docs/next/category/rhel-instances', 'a6c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/storage',
                component: ComponentCreator('/docs/next/category/storage', 'e4d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/storage-as-a-service',
                component: ComponentCreator('/docs/next/category/storage-as-a-service', '10a'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/category/tools-and-utilities',
                component: ComponentCreator('/docs/next/category/tools-and-utilities', '952'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/virtual-firewalls',
                component: ComponentCreator('/docs/next/category/virtual-firewalls', '00a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/virtual-private-clouds',
                component: ComponentCreator('/docs/next/category/virtual-private-clouds', '96a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/category/windows-instances',
                component: ComponentCreator('/docs/next/category/windows-instances', '269'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/FAQs/',
                component: ComponentCreator('/docs/next/FAQs/', '806'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/ManagedSolutions/ManagedDatabases',
                component: ComponentCreator('/docs/next/FAQs/ManagedSolutions/ManagedDatabases', 'e77'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/ManagedSolutions/ResiliencyAssuranceService',
                component: ComponentCreator('/docs/next/FAQs/ManagedSolutions/ResiliencyAssuranceService', 'a29'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory',
                component: ComponentCreator('/docs/next/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory', 'ee1'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/CloudAssureServices/CloudAssure',
                component: ComponentCreator('/docs/next/FAQs/Other Services/CloudAssureServices/CloudAssure', 'da0'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/CloudAssureServices/MigrationAssist',
                component: ComponentCreator('/docs/next/FAQs/Other Services/CloudAssureServices/MigrationAssist', 'df6'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/CloudAssureServices/ProfessionalService',
                component: ComponentCreator('/docs/next/FAQs/Other Services/CloudAssureServices/ProfessionalService', '23a'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/StorageasaService/File Storage',
                component: ComponentCreator('/docs/next/FAQs/Other Services/StorageasaService/File Storage', 'b27'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/FAQs/Other Services/StorageasaService/ObjectStorage',
                component: ComponentCreator('/docs/next/FAQs/Other Services/StorageasaService/ObjectStorage', '168'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/next/Knowledgebase/DifferenceBetweenL2NetworksandVPC',
                component: ComponentCreator('/docs/next/Knowledgebase/DifferenceBetweenL2NetworksandVPC', 'c36'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/IPv4Networking',
                component: ComponentCreator('/docs/next/Knowledgebase/IPv4Networking', '8ad'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/WhatisaVirtualFirewallintheCloud',
                component: ComponentCreator('/docs/next/Knowledgebase/WhatisaVirtualFirewallintheCloud', '81c'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/WhatisaVPC',
                component: ComponentCreator('/docs/next/Knowledgebase/WhatisaVPC', '20c'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/WhatisInstances',
                component: ComponentCreator('/docs/next/Knowledgebase/WhatisInstances', 'a22'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/WhatisIPAddressSubnetTierandCIDR',
                component: ComponentCreator('/docs/next/Knowledgebase/WhatisIPAddressSubnetTierandCIDR', '644'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/Knowledgebase/WorkingwithVPNConnectionsinaVPC',
                component: ComponentCreator('/docs/next/Knowledgebase/WorkingwithVPNConnectionsinaVPC', '169'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/next/ReleaseNotes/',
                component: ComponentCreator('/docs/next/ReleaseNotes/', '344'),
                exact: true,
                sidebar: "sidebar4"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/AccountProfile',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/AccountProfile', '91f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/AddingCreditPoints',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/AddingCreditPoints', '4db'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/SubscriptionsandServices',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/SubscriptionsandServices', 'd28'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/UnbilledCharges',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/UnbilledCharges', '409'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/UsageFeed',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/UsageFeed', '24a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AccountCentre/ViewingServiceBalanceDetails',
                component: ComponentCreator('/docs/next/Subscribers/AccountCentre/ViewingServiceBalanceDetails', '63e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/AddingTeamMembers',
                component: ComponentCreator('/docs/next/Subscribers/AddingTeamMembers', '2e9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups',
                component: ComponentCreator('/docs/next/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups', '958'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/Autoscale/Modifying Configurations',
                component: ComponentCreator('/docs/next/Subscribers/Compute/Autoscale/Modifying Configurations', 'e8c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups',
                component: ComponentCreator('/docs/next/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups', 'c43'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine', 'b73'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard', '745'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD', '705'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster', '18a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster', '6d0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana', 'f76'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard', '3ab'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations', 'a33'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules', '885'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters', '1e5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster', '89b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails', '7cc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters',
                component: ComponentCreator('/docs/next/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters', 'd5e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance', '029'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances', '7d5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts', '5b7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints', '871'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations', 'a39'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks', '770'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingVolume',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ManagingVolume', 'c8d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances', '793'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances', '0d7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs', '90a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances', 'd47'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/next/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation', '1dc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance', 'e18'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/CreatingRHELInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/CreatingRHELInstances', 'a04'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ManagingAlerts',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ManagingAlerts', 'a9e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints', '663'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ManagingNetworks',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ManagingNetworks', 'c14'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations', '500'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ManagingVolume',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ManagingVolume', 'f1f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances', 'ca6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances', 'cac'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ViewingGraphs',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ViewingGraphs', 'c58'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ViewingRHELInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ViewingRHELInstances', 'cf1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/RHELInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/next/Subscribers/Compute/RHELInstances/ViewingUtilisation', '5d5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances', 'a86'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points', '363'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ManagingAlerts',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ManagingAlerts', '6c2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ManagingNetworks',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ManagingNetworks', 'df1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ManagingVolume',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ManagingVolume', '9c6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations', '0c0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances', 'c0d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances', '16d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ViewingGraphs',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ViewingGraphs', 'dc6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ViewingUtilisation', 'fee'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances',
                component: ComponentCreator('/docs/next/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances', 'cdc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/GettingStartedonYntraaCloud',
                component: ComponentCreator('/docs/next/Subscribers/GettingStartedonYntraaCloud', 'e75'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/intro',
                component: ComponentCreator('/docs/next/Subscribers/intro', 'd8d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks', '054'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations', 'c55'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks', '71e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel', '909'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance', 'f5f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint', '33b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations', 'd57'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks', '5d1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance', 'fb8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails', '3ce'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances', 'aa2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses', 'fc4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations', '1b2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway', '9ad'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails', 'ba4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances', '5f7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways', 'fc9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall', '3dd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts', '326'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations', '76f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints', '3a0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume', 'df9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement', '213'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall', '7cf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs', 'e13'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation', 'fd8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails', '1cf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls', '300'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules', '4ef'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC', '81e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers', 'adb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList', '7e7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances', '59f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations', '8f3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC', '7a5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails', '44f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs',
                component: ComponentCreator('/docs/next/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs', '15a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Other Services/ServicesOffered',
                component: ComponentCreator('/docs/next/Subscribers/Other Services/ServicesOffered', '08c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Other Services/SubscribingtoaService',
                component: ComponentCreator('/docs/next/Subscribers/Other Services/SubscribingtoaService', '672'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/SigningIn',
                component: ComponentCreator('/docs/next/Subscribers/SigningIn', 'de5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/SigningUp',
                component: ComponentCreator('/docs/next/Subscribers/SigningUp', '7e9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/CreatingDataDisk',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/CreatingDataDisk', '646'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume', 'ed1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules', 'e79'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/ManagingOperations',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/ManagingOperations', '0fd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume', '354'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails', 'da1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes',
                component: ComponentCreator('/docs/next/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes', 'cb2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket', '54e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage', '830'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket', '43a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList', 'd3c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket', 'a17'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails',
                component: ComponentCreator('/docs/next/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails', 'bb7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/SystemRequirements',
                component: ComponentCreator('/docs/next/Subscribers/SystemRequirements', '002'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/ToolsandUtilities/AddingVPNGateways',
                component: ComponentCreator('/docs/next/Subscribers/ToolsandUtilities/AddingVPNGateways', '061'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages',
                component: ComponentCreator('/docs/next/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages', '166'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints',
                component: ComponentCreator('/docs/next/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints', '53d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/next/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs',
                component: ComponentCreator('/docs/next/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs', 'aa1'),
                exact: true,
                sidebar: "sidebar1"
              }
            ]
          }
        ]
      },
      {
        path: '/docs',
        component: ComponentCreator('/docs', 'aa4'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '33a'),
            routes: [
              {
                path: '/docs/category/account-centre',
                component: ComponentCreator('/docs/category/account-centre', '23a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/autoscale',
                component: ComponentCreator('/docs/category/autoscale', '8f1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/block-volumes',
                component: ComponentCreator('/docs/category/block-volumes', '5ee'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/cloud-assure-services',
                component: ComponentCreator('/docs/category/cloud-assure-services', 'afe'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/category/compute',
                component: ComponentCreator('/docs/category/compute', 'a28'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/l2-networks',
                component: ComponentCreator('/docs/category/l2-networks', 'f07'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/load-balancer-instances',
                component: ComponentCreator('/docs/category/load-balancer-instances', 'abc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/managed-kubernetes',
                component: ComponentCreator('/docs/category/managed-kubernetes', '905'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/managed-solutions',
                component: ComponentCreator('/docs/category/managed-solutions', 'df9'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/category/nat-gateways',
                component: ComponentCreator('/docs/category/nat-gateways', '049'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/network-and-security',
                component: ComponentCreator('/docs/category/network-and-security', '4e1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/object-storage-buckets',
                component: ComponentCreator('/docs/category/object-storage-buckets', '425'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/other-linux-instances',
                component: ComponentCreator('/docs/category/other-linux-instances', '0c0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/other-services',
                component: ComponentCreator('/docs/category/other-services', 'eb7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/other-services-1',
                component: ComponentCreator('/docs/category/other-services-1', '381'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/category/rhel-instances',
                component: ComponentCreator('/docs/category/rhel-instances', '163'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/storage',
                component: ComponentCreator('/docs/category/storage', '438'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/storage-as-a-service',
                component: ComponentCreator('/docs/category/storage-as-a-service', '72b'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/category/tools-and-utilities',
                component: ComponentCreator('/docs/category/tools-and-utilities', '6e6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/virtual-firewalls',
                component: ComponentCreator('/docs/category/virtual-firewalls', '453'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/virtual-private-clouds',
                component: ComponentCreator('/docs/category/virtual-private-clouds', '733'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/category/windows-instances',
                component: ComponentCreator('/docs/category/windows-instances', 'a38'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/FAQs/',
                component: ComponentCreator('/docs/FAQs/', '216'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/ManagedSolutions/ManagedDatabases',
                component: ComponentCreator('/docs/FAQs/ManagedSolutions/ManagedDatabases', '1dc'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/ManagedSolutions/ResiliencyAssuranceService',
                component: ComponentCreator('/docs/FAQs/ManagedSolutions/ResiliencyAssuranceService', '70c'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory', '31e'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/CloudAssure',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/CloudAssure', '734'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/MigrationAssist',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/MigrationAssist', 'b66'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/ProfessionalService',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/ProfessionalService', '8f3'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/StorageasaService/File Storage',
                component: ComponentCreator('/docs/FAQs/Other Services/StorageasaService/File Storage', '14d'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/StorageasaService/ObjectStorage',
                component: ComponentCreator('/docs/FAQs/Other Services/StorageasaService/ObjectStorage', '8bf'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/Knowledgebase/DifferenceBetweenL2NetworksandVPC',
                component: ComponentCreator('/docs/Knowledgebase/DifferenceBetweenL2NetworksandVPC', '44a'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/IPv4Networking',
                component: ComponentCreator('/docs/Knowledgebase/IPv4Networking', 'dfd'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisaVirtualFirewallintheCloud',
                component: ComponentCreator('/docs/Knowledgebase/WhatisaVirtualFirewallintheCloud', 'eea'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisaVPC',
                component: ComponentCreator('/docs/Knowledgebase/WhatisaVPC', 'd60'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisInstances',
                component: ComponentCreator('/docs/Knowledgebase/WhatisInstances', 'c67'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisIPAddressSubnetTierandCIDR',
                component: ComponentCreator('/docs/Knowledgebase/WhatisIPAddressSubnetTierandCIDR', '4c9'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WorkingwithVPNConnectionsinaVPC',
                component: ComponentCreator('/docs/Knowledgebase/WorkingwithVPNConnectionsinaVPC', '63f'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/ReleaseNotes/',
                component: ComponentCreator('/docs/ReleaseNotes/', '107'),
                exact: true,
                sidebar: "sidebar4"
              },
              {
                path: '/docs/Subscribers/AccountCentre/AccountProfile',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/AccountProfile', '1b3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/AddingCreditPoints',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/AddingCreditPoints', '985'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/SubscriptionsandServices',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/SubscriptionsandServices', '9cb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/UnbilledCharges',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/UnbilledCharges', '35c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/UsageFeed',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/UsageFeed', '07a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/ViewingServiceBalanceDetails',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/ViewingServiceBalanceDetails', '659'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AddingTeamMembers',
                component: ComponentCreator('/docs/Subscribers/AddingTeamMembers', '83a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups', '3f8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/Modifying Configurations',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/Modifying Configurations', '13c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups', '9f8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine', '64d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard', '3b0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD', 'ca7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster', '294'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster', '0ad'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana', 'a98'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard', 'c60'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations', '111'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules', 'e1d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters', '7c6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster', '453'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails', '3c4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters', '397'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance', '49f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances', 'e98'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts', '17c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints', '736'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations', '38d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks', '24c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingVolume', 'a77'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances', '6da'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances', '1ff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs', '3e1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances', '15c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation', 'f91'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance', 'f88'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/CreatingRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/CreatingRHELInstances', '26c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingAlerts', '64d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints', '14e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingNetworks', 'bd3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations', '3fe'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingVolume', 'f56'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances', '1e5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances', '4f9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingGraphs', '19b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingRHELInstances', '5fd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingUtilisation', 'a97'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances', 'a4d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points', 'b74'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingAlerts', 'e66'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingNetworks', 'da5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingVolume', 'f26'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations', '0e1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances', '386'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances', '3f0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingGraphs', '526'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingUtilisation', '387'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances', 'c69'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/GettingStartedonYntraaCloud',
                component: ComponentCreator('/docs/Subscribers/GettingStartedonYntraaCloud', '34f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/intro',
                component: ComponentCreator('/docs/Subscribers/intro', '44e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks', 'a5d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations', 'b20'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks', 'da7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel', '6ae'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance', 'f7e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint', '952'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations', 'db2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks', '562'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance', '951'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails', '31a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances', '6c3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses', 'b0d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations', '705'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway', '8a0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails', '584'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances', '1c2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways', 'c3b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall', 'b17'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts', '45e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations', 'fff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints', 'daf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume', 'f33'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement', '7fb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall', 'c9b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs', '635'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation', '738'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails', '2f8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls', 'fd9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules', '429'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC', 'ad5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers', 'f40'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList', 'be0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances', '94e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations', 'b97'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC', '09e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails', 'f49'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs', '539'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Other Services/ServicesOffered',
                component: ComponentCreator('/docs/Subscribers/Other Services/ServicesOffered', 'f97'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Other Services/SubscribingtoaService',
                component: ComponentCreator('/docs/Subscribers/Other Services/SubscribingtoaService', '195'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SigningIn',
                component: ComponentCreator('/docs/Subscribers/SigningIn', '320'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SigningUp',
                component: ComponentCreator('/docs/Subscribers/SigningUp', 'b71'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingDataDisk',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingDataDisk', 'f98'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume', '2ce'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules', 'd6d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ManagingOperations',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ManagingOperations', '67a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume', '682'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails', 'a2c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes', '01b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket', '6a4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage', 'fd6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket', '270'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList', 'c00'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket', '222'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails', '320'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SystemRequirements',
                component: ComponentCreator('/docs/Subscribers/SystemRequirements', '179'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/AddingVPNGateways',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/AddingVPNGateways', 'be5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages', '38b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints', '894'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs', '05f'),
                exact: true,
                sidebar: "sidebar1"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
