(function (window, document) {
    /*
    * Plugin: AltinFiyatlari
    * Açıklama:
    * Bu eklenti, anlikaltinfiyatlari.com adresinden Socket.io ile gerçek zamanlı 
    * altın ve döviz verilerini görüntülemeye yarayan bir araçtır.
    * Veriler gerçek zamanlı olarak güncellenir.
    */
    const AltinFiyatlari = {
        configs: {
            selector: 'body',    // Hedef öğe
            socketUrl: 'https://socket.anlikaltinfiyatlari.com',
            socketPath: '/sio/p7013/socket.io',
            tableClass: 'table table-striped table-bordered',
            showItems: ['HAS', 'GRAM_ALTIN', 'CEYREK_YENI', 'CEYREK_ESKI', 'YARIM_YENI', 'YARIM_ESKI', 'TEK_YENI', 'TEK_ESKI', 'USD', 'EUR'] // Gösterilecek kodlar
        },

        socket: null,
        isConnected: false,

        // Kod etiketleri
        labels: {
            'HAS': { label: 'Has Altın (24 Ayar)', icon: '🏆' },
            'GRAM_ALTIN': { label: 'Gram Altın', icon: 'G' },
            'CEYREK_YENI': { label: 'Yeni Çeyrek Altın', icon: '¼' },
            'CEYREK_ESKI': { label: 'Eski Çeyrek Altın', icon: '¼' },
            'YARIM_YENI': { label: 'Yeni Yarım Altın', icon: '½' },
            'YARIM_ESKI': { label: 'Eski Yarım Altın', icon: '½' },
            'TEK_YENI': { label: 'Yeni Tam Altın', icon: '1' },
            'TEK_ESKI': { label: 'Eski Tam Altın', icon: '1' },
            'USD': { label: 'USD / TRY', icon: '$' },
            'EUR': { label: 'EUR / TRY', icon: '€' },
            'ATA_LIRA': { label: 'Ata Lira', icon: '🪙' },
            'ATA_5LI': { label: 'Ata 5li', icon: '🪙' },
            'GREMSE': { label: 'Gremse Altın', icon: 'G' },
            'AYAR22': { label: '22 Ayar Altın', icon: 'G' },
            'AYAR14': { label: '14 Ayar Altın', icon: 'G' }
        },

        // Konfigürasyonları güncelleme
        setConfigs: function(newConfigs) {
            this.configs = { ...this.configs, ...newConfigs };
            if (this.socket) {
                this.disconnect();
            }
            this.connect();
        },

        // Tablo oluştur
        createTable: function() {
            const targetElement = document.querySelector(this.configs.selector);
            if (!targetElement) {
                console.error('Hedef element bulunamadı:', this.configs.selector);
                return;
            }

            targetElement.innerHTML = '';
            const table = document.createElement('table');
            table.setAttribute('id', 'altinTable');
            table.setAttribute('class', this.configs.tableClass);
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Cins</th>
                        <th>Alış</th>
                        <th>Satış</th>
                    </tr>
                </thead>
                <tbody id="altinTableBody">
                    <tr>
                        <td colspan="3" style="text-align:center;">
                            <em>Veriler yükleniyor...</em>
                        </td>
                    </tr>
                </tbody>
            `;
            targetElement.appendChild(table);
        },

        // Tabloyu güncelle
        updateTable: function(data) {
            const tableBody = document.getElementById('altinTableBody');
            if (!tableBody) return;

            tableBody.innerHTML = '';

            this.configs.showItems.forEach(code => {
                if (data[code]) {
                    const item = data[code];
                    const labelInfo = this.labels[code] || { label: code, icon: '•' };
                    
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${labelInfo.icon} ${labelInfo.label}</td>
                        <td>${item.alis} ₺</td>
                        <td>${item.satis} ₺</td>
                    `;
                    tableBody.appendChild(row);
                }
            });
        },

        // Socket.io bağlantısı
        connect: function() {
            if (typeof io === 'undefined') {
                console.error('Socket.io kütüphanesi yüklenmemiş! Lütfen <script src="https://cdn.socket.io/4.7.2/socket.io.min.js"></script> ekleyin');
                return;
            }

            this.createTable();

            this.socket = io(this.configs.socketUrl, {
                path: this.configs.socketPath,
                transports: ['websocket']
            });

            this.socket.on('connect', () => {
                this.isConnected = true;
                console.log('✅ Altın fiyatları bağlantısı kuruldu');
            });

            this.socket.on('kapalicarsi', (response) => {
                const data = typeof response === 'string' ? JSON.parse(response) : response;
                this.updateTable(data);
            });

            this.socket.on('disconnect', () => {
                this.isConnected = false;
                console.log('❌ Bağlantı kesildi');
            });

            this.socket.on('error', (error) => {
                console.error('Socket hatası:', error);
            });
        },

        // Bağlantıyı kes
        disconnect: function() {
            if (this.socket) {
                this.socket.disconnect();
                this.socket = null;
                this.isConnected = false;
            }
        },

        // Manuel başlatma
        start: function() {
            this.connect();
        }
    };

    // Sayfa yüklendiğinde otomatik başlat
    document.addEventListener('DOMContentLoaded', () => {
        // Socket.io yüklü mü kontrol et
        if (typeof io !== 'undefined') {
            AltinFiyatlari.start();
        } else {
            console.warn('⚠️ Socket.io kütüphanesi bulunamadı. Lütfen önce Socket.io CDN ekleyin.');
        }
    });

    // Global erişim
    window.AltinFiyatlari = AltinFiyatlari;

})(window, document));
