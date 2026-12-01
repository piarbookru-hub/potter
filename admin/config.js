'use strict';
// Настройки конкретного размещения. Для другого сайта измените owner/repo/branch.
// Токен сюда не записывать: он вводится в интерфейсе и хранится только в сессии.
const CMS_CONFIG = Object.freeze({
    owner: 'piarbookru-hub',
    repo: 'piarbook',
    branch: 'main',
    projectName: 'Визуальный редактор',
    // Рабочий режим разработки: выполнять JavaScript доверенного сайта в превью.
    // В этом режиме код сайта имеет доступ к окну редактора и токену сессии.
    // Не открывайте недоверенные проекты с активным токеном.
    previewScripts: true,
    extraEditableSelectors: [],
    imageWrappers: ['.vessel', '.img-ph'],
    // Исключения из автоматической разметки. Также работает data-cms-ignore.
    ignoredSelectors: [],
    allowedDocumentExtensions: ['pdf', 'txt', 'csv', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip']
});
