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
    component: ComponentCreator('/docs', 'ce1'),
    routes: [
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
        component: ComponentCreator('/docs', '921'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '3cf'),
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
                component: ComponentCreator('/docs/FAQs/', '158'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/ManagedSolutions/ManagedDatabases',
                component: ComponentCreator('/docs/FAQs/ManagedSolutions/ManagedDatabases', '7a7'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/ManagedSolutions/ResiliencyAssuranceService',
                component: ComponentCreator('/docs/FAQs/ManagedSolutions/ResiliencyAssuranceService', 'd6f'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/AssesmentandAdvisory', '244'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/CloudAssure',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/CloudAssure', 'efa'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/MigrationAssist',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/MigrationAssist', '53b'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/CloudAssureServices/ProfessionalService',
                component: ComponentCreator('/docs/FAQs/Other Services/CloudAssureServices/ProfessionalService', '8e6'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/StorageasaService/File Storage',
                component: ComponentCreator('/docs/FAQs/Other Services/StorageasaService/File Storage', '083'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/FAQs/Other Services/StorageasaService/ObjectStorage',
                component: ComponentCreator('/docs/FAQs/Other Services/StorageasaService/ObjectStorage', '7af'),
                exact: true,
                sidebar: "sidebar2"
              },
              {
                path: '/docs/Knowledgebase/DifferenceBetweenL2NetworksandVPC',
                component: ComponentCreator('/docs/Knowledgebase/DifferenceBetweenL2NetworksandVPC', 'a6a'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/IPv4Networking',
                component: ComponentCreator('/docs/Knowledgebase/IPv4Networking', 'de7'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisaVirtualFirewallintheCloud',
                component: ComponentCreator('/docs/Knowledgebase/WhatisaVirtualFirewallintheCloud', '111'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisaVPC',
                component: ComponentCreator('/docs/Knowledgebase/WhatisaVPC', '1a8'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisInstances',
                component: ComponentCreator('/docs/Knowledgebase/WhatisInstances', '2a2'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WhatisIPAddressSubnetTierandCIDR',
                component: ComponentCreator('/docs/Knowledgebase/WhatisIPAddressSubnetTierandCIDR', 'e89'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/Knowledgebase/WorkingwithVPNConnectionsinaVPC',
                component: ComponentCreator('/docs/Knowledgebase/WorkingwithVPNConnectionsinaVPC', 'e96'),
                exact: true,
                sidebar: "sidebar3"
              },
              {
                path: '/docs/ReleaseNotes/',
                component: ComponentCreator('/docs/ReleaseNotes/', '996'),
                exact: true,
                sidebar: "sidebar4"
              },
              {
                path: '/docs/Subscribers/AccountCentre/AccountProfile',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/AccountProfile', '02c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/AddingCreditPoints',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/AddingCreditPoints', '8fb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/SubscriptionsandServices',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/SubscriptionsandServices', '3c7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/UnbilledCharges',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/UnbilledCharges', '689'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/UsageFeed',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/UsageFeed', '848'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AccountCentre/ViewingServiceBalanceDetails',
                component: ComponentCreator('/docs/Subscribers/AccountCentre/ViewingServiceBalanceDetails', 'cdb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/AddingTeamMembers',
                component: ComponentCreator('/docs/Subscribers/AddingTeamMembers', '917'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/CreatingAutoscaleGroups', '650'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/Modifying Configurations',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/Modifying Configurations', 'd51'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups',
                component: ComponentCreator('/docs/Subscribers/Compute/Autoscale/ViewingAutoscaleGroups', '89e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/AccessingaClusterusingtheCommandLine', '6a8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/Accessingthekubernetesdashboard', 'd90'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/BackupingandRestoringETCD', '4cf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/CreatingaKubernetesCluster', 'bf5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/InstallingACSCSIDriveronK8sCluster', 'd0e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/InstallingPrometheusandGrafana', '9be'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/KubernetesDashboard', 'e09'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ManagingKubernetesClusterOperations', '2f8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ManagingNetworkRules', '7d9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ScalingKubernetesClusters', '4f2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/StoppingandStartingaKubernetesCluster', '8b9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusterDetails', 'fcb'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters',
                component: ComponentCreator('/docs/Subscribers/Compute/ManagedKubernetes/ViewingKubernetesClusters', 'efc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ConnectingtoaLinuxInstance', '652'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/CreatingLinuxInstances', '9f5'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingAlerts', '242'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingInstanceRestorePoints', 'a30'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingLinuxInstanceOperations', '44c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingNetworks', 'b87'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ManagingVolume', '8a0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ReconfiguringLinuxInstances', '201'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/Viewing Details of Linux Instances', '4cf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingGraphs', 'c7c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingLinuxInstances', '0ff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/OtherLinuxInstances/ViewingUtilisation', 'fc4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ConnectingtoaRHELInstance', '5fa'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/CreatingRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/CreatingRHELInstances', '5cf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingAlerts', 'bed'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingInstanceRestorePoints', '1d0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingNetworks', '0a2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingRHELInstanceOperations', '66d'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ManagingVolume', 'ac2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ReconfiguringRHELInstances', '1ea'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingDetailsofRHELInstances', '7f9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingGraphs', '3d7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingRHELInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingRHELInstances', 'bf9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/RHELInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/RHELInstances/ViewingUtilisation', 'af0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/CreatingWindowsInstances', 'a01'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/Managing Instance Restore Points', '7f2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingAlerts', '4c4'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingNetworks', '8cc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingVolume', 'f53'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ManagingWindowInstanceOperations', '0db'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ReconfiguringWindowInstances', '312'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingDetailsofWindowsInstances', '902'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingGraphs', 'f8e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingUtilisation', '24b'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances',
                component: ComponentCreator('/docs/Subscribers/Compute/WindowsInstances/ViewingWindowsInstances', '022'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/GettingStartedonYntraaCloud',
                component: ComponentCreator('/docs/Subscribers/GettingStartedonYntraaCloud', '5c8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/intro',
                component: ComponentCreator('/docs/Subscribers/intro', '7a6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/AddinganL2Networks', 'bbc'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/ManagingL2NetworksOperations', '363'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/L2 Networks/ViewingL2Networks', '9d3'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/AccessingtheAlteonLBIControlPanel', '079'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/CreatingaLoadBalancerInstance', '841'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingInstanceRestorePoint', '8bd'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingLoadBalanceInstanceOperations', '52f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ManagingNetworks', '242'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ReconfiguringLoadBalancerInstance', '5b8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstanceDetails', '813'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/LoadBalancerInstances/ViewingLoadBalancerInstances', '119'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingIPAddresses', 'aed'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ManagingNATGatewayOperations', 'eaf'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/StartingandStoppingaNATGateway', '6ca'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayDetails', '098'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGatewayInstances', '684'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/NATGateways/ViewingNATGateways', '915'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/CreatingaVirtualFirewall', '77f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingAlerts', '075'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingFirewallInstanceOperations', '153'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingInstanceRestorePoints', '39c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ManagingVolume', '852'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/NetworkingManagement', '65c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ReconfiguringVirtualFirewall', '4f7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingGraphs', '6d8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingUtilisation', '9ec'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewallInstanceDetails', '726'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualFirewall/ViewingVirtualFirewalls', 'f9e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/AddingIPv4AddressesandRules', 'ec7'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingaVPC', 'cb9'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/CreatingSubnetsandTiers', '96f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingAccessControlList', '55a'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCInstances', '776'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ManagingVPCOperations', '250'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ReconfiguringaVPC', 'd59'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCDetails', '97e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs',
                component: ComponentCreator('/docs/Subscribers/NetworkandSecurity/VirtualPrivateClouds/ViewingVPCs', '069'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Other Services/ServicesOffered',
                component: ComponentCreator('/docs/Subscribers/Other Services/ServicesOffered', '4ff'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Other Services/SubscribingtoaService',
                component: ComponentCreator('/docs/Subscribers/Other Services/SubscribingtoaService', 'd4c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SigningIn',
                component: ComponentCreator('/docs/Subscribers/SigningIn', 'dab'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SigningUp',
                component: ComponentCreator('/docs/Subscribers/SigningUp', '1b0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingDataDisk',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingDataDisk', 'd38'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingDiskRestorePointsandVolume', '964'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/CreatingRestorePointSchedules', '2c1'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ManagingOperations',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ManagingOperations', 'fe8'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ResizingtheBlockVolume', 'ad6'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumeDetails', 'd11'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes',
                component: ComponentCreator('/docs/Subscribers/Storage/BlockVolumes/ViewingBlockVolumes', 'a60'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/AddingObjectinBucket', 'f0e'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/CreatingObjectStorage', '6c0'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/DeletingObjectBucket', '357'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/IntegrationDetailsandFeatureList', '55f'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucket', 'e91'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails',
                component: ComponentCreator('/docs/Subscribers/Storage/ObjectStorageBuckets/ViewingObjectStorageBucketDetails', '22c'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/SystemRequirements',
                component: ComponentCreator('/docs/Subscribers/SystemRequirements', '900'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/AddingVPNGateways',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/AddingVPNGateways', '577'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages', '6b2'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingInstanceandDiskRestorePoints', '732'),
                exact: true,
                sidebar: "sidebar1"
              },
              {
                path: '/docs/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs',
                component: ComponentCreator('/docs/Subscribers/ToolsandUtilities/ManagingSSHKeyPairs', '9f3'),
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
